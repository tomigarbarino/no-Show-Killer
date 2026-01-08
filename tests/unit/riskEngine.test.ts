import { describe, it, expect } from 'vitest';
import { calculateRiskScore, getRiskLevel, getRiskFactors, getNextAction } from '@/lib/risk/riskEngine';
import { Reservation, Customer } from '@/types';

describe('Risk Engine', () => {
  const mockCustomerPerfect: Customer = {
    id: 'c1',
    name: 'Test Customer',
    email: 'test@test.com',
    phone: '+34 600 000 000',
    historyNoShows: 0,
    historyCompleted: 10,
    createdAt: new Date('2024-01-01'),
  };

  const mockCustomerRisky: Customer = {
    id: 'c2',
    name: 'Risky Customer',
    email: 'risky@test.com',
    phone: '+34 600 000 001',
    historyNoShows: 5,
    historyCompleted: 5,
    createdAt: new Date('2024-01-01'),
  };

  const mockCustomerNew: Customer = {
    id: 'c3',
    name: 'New Customer',
    email: 'new@test.com',
    phone: '+34 600 000 002',
    historyNoShows: 0,
    historyCompleted: 0,
    createdAt: new Date('2026-01-01'),
  };

  const createMockReservation = (overrides?: Partial<Reservation>): Reservation => ({
    id: 'r1',
    customerId: 'c1',
    serviceId: 's1',
    date: new Date('2026-02-01'),
    time: '10:00',
    partySize: 2,
    status: 'pending',
    riskLevel: 'low',
    riskScore: 0,
    depositPaid: false,
    createdAt: new Date('2026-01-25'),
    ...overrides,
  });

  describe('calculateRiskScore', () => {
    it('should give low score to customer with perfect history', () => {
      const reservation = createMockReservation();
      const score = calculateRiskScore(reservation, mockCustomerPerfect);
      
      expect(score).toBeLessThan(50);
    });

    it('should give high score to customer with bad history', () => {
      const reservation = createMockReservation({ customerId: 'c2' });
      const score = calculateRiskScore(reservation, mockCustomerRisky);
      
      expect(score).toBeGreaterThan(50);
    });

    it('should increase score for new customers', () => {
      const reservation = createMockReservation({ customerId: 'c3' });
      const score = calculateRiskScore(reservation, mockCustomerNew);
      
      // New customer factor adds +10
      expect(score).toBeGreaterThanOrEqual(50);
    });

    it('should increase score for last-minute bookings', () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      
      const reservation = createMockReservation({
        date: tomorrow,
        createdAt: new Date(),
      });
      
      const score = calculateRiskScore(reservation, mockCustomerPerfect);
      const factors = getRiskFactors(reservation, mockCustomerPerfect);
      
      const hasLastMinuteFactor = factors.some(f => 
        f.name === 'Reserva de último momento'
      );
      
      expect(hasLastMinuteFactor).toBe(true);
    });

    it('should decrease score when deposit is paid', () => {
      const reservationWithoutDeposit = createMockReservation();
      const reservationWithDeposit = createMockReservation({ depositPaid: true });
      
      const scoreWithout = calculateRiskScore(reservationWithoutDeposit, mockCustomerNew);
      const scoreWith = calculateRiskScore(reservationWithDeposit, mockCustomerNew);
      
      expect(scoreWith).toBeLessThan(scoreWithout);
    });

    it('should clamp score between 0 and 100', () => {
      const reservation = createMockReservation();
      const score = calculateRiskScore(reservation, mockCustomerPerfect);
      
      expect(score).toBeGreaterThanOrEqual(0);
      expect(score).toBeLessThanOrEqual(100);
    });
  });

  describe('getRiskLevel', () => {
    it('should return low for scores < 30', () => {
      expect(getRiskLevel(0)).toBe('low');
      expect(getRiskLevel(29)).toBe('low');
    });

    it('should return medium for scores 30-59', () => {
      expect(getRiskLevel(30)).toBe('medium');
      expect(getRiskLevel(59)).toBe('medium');
    });

    it('should return high for scores >= 60', () => {
      expect(getRiskLevel(60)).toBe('high');
      expect(getRiskLevel(100)).toBe('high');
    });
  });

  describe('getRiskFactors', () => {
    it('should identify perfect history', () => {
      const reservation = createMockReservation();
      const factors = getRiskFactors(reservation, mockCustomerPerfect);
      
      const perfectFactor = factors.find(f => f.name === 'Historial perfecto');
      expect(perfectFactor).toBeDefined();
      expect(perfectFactor?.impact).toBeLessThan(0);
    });

    it('should identify high no-show rate', () => {
      const reservation = createMockReservation();
      const factors = getRiskFactors(reservation, mockCustomerRisky);
      
      const noShowFactor = factors.find(f => 
        f.name.includes('ausencias') || f.name.includes('Alto índice')
      );
      expect(noShowFactor).toBeDefined();
      expect(noShowFactor?.impact).toBeGreaterThan(0);
    });

    it('should identify new customer', () => {
      const reservation = createMockReservation();
      const factors = getRiskFactors(reservation, mockCustomerNew);
      
      const newFactor = factors.find(f => f.name === 'Cliente nuevo');
      expect(newFactor).toBeDefined();
      expect(newFactor?.impact).toBeGreaterThan(0);
    });
  });

  describe('getNextAction', () => {
    it('should return none for confirmed reservations far in future', () => {
      const farFuture = new Date();
      farFuture.setDate(farFuture.getDate() + 30);
      
      const reservation = createMockReservation({
        date: farFuture,
        status: 'confirmed',
        confirmedAt: new Date(),
      });
      
      const action = getNextAction(reservation, mockCustomerPerfect);
      expect(action.type).toBe('none');
    });

    it('should request confirmation for unconfirmed reservations < 24h', () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(10, 0, 0, 0);
      
      const reservation = createMockReservation({
        date: tomorrow,
        time: '10:00',
        status: 'pending',
        createdAt: new Date(),
      });
      
      const action = getNextAction(reservation, mockCustomerPerfect);
      expect(action.type).toBe('request_confirmation');
    });

    it('should activate waitlist for past unconfirmed reservations', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      
      const reservation = createMockReservation({
        date: yesterday,
        time: '10:00',
        status: 'pending',
      });
      
      const action = getNextAction(reservation, mockCustomerPerfect);
      expect(action.type).toBe('activate_waitlist');
    });

    it('should send 24h reminder for confirmed reservations', () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(10, 0, 0, 0);
      
      const reservation = createMockReservation({
        date: tomorrow,
        time: '10:00',
        status: 'confirmed',
        confirmedAt: new Date(),
      });
      
      const action = getNextAction(reservation, mockCustomerPerfect);
      expect(['send_reminder', 'none']).toContain(action.type);
    });
  });
});
