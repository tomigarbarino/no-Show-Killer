import { describe, it, expect } from 'vitest';
import { 
  activateWaitlist, 
  calculateWaitlistPriority, 
  generateWaitlistNotification,
  matchesSlot 
} from '@/lib/waitlist/waitlistEngine';
import { WaitlistEntry, Reservation, Customer } from '@/types';

describe('Waitlist Engine', () => {
  const mockCustomerLoyal: Customer = {
    id: 'c1',
    name: 'Loyal Customer',
    email: 'loyal@test.com',
    phone: '+34 600 000 000',
    historyNoShows: 0,
    historyCompleted: 15,
    createdAt: new Date('2024-01-01'),
  };

  const mockCustomerNew: Customer = {
    id: 'c2',
    name: 'New Customer',
    email: 'new@test.com',
    phone: '+34 600 000 001',
    historyNoShows: 0,
    historyCompleted: 0,
    createdAt: new Date('2026-01-01'),
  };

  const createMockWaitlistEntry = (overrides?: Partial<WaitlistEntry>): WaitlistEntry => ({
    id: 'w1',
    customerId: 'c1',
    serviceId: 's1',
    partySize: 2,
    priority: 3,
    createdAt: new Date('2026-01-01'),
    ...overrides,
  });

  const createMockReservation = (overrides?: Partial<Reservation>): Reservation => ({
    id: 'r1',
    customerId: 'c1',
    serviceId: 's1',
    date: new Date('2026-01-15'),
    time: '10:00',
    partySize: 2,
    status: 'cancelled',
    riskLevel: 'low',
    riskScore: 0,
    depositPaid: false,
    createdAt: new Date('2026-01-10'),
    ...overrides,
  });

  describe('activateWaitlist', () => {
    it('should filter by matching service', () => {
      const reservation = createMockReservation({ serviceId: 's1' });
      const waitlist: WaitlistEntry[] = [
        createMockWaitlistEntry({ id: 'w1', serviceId: 's1' }),
        createMockWaitlistEntry({ id: 'w2', serviceId: 's2' }),
        createMockWaitlistEntry({ id: 'w3', serviceId: 's1' }),
      ];

      const result = activateWaitlist(reservation, waitlist);
      
      expect(result).toHaveLength(2);
      expect(result.every(e => e.serviceId === 's1')).toBe(true);
    });

    it('should sort by priority (high to low)', () => {
      const reservation = createMockReservation({ serviceId: 's1' });
      const waitlist: WaitlistEntry[] = [
        createMockWaitlistEntry({ id: 'w1', priority: 3 }),
        createMockWaitlistEntry({ id: 'w2', priority: 5 }),
        createMockWaitlistEntry({ id: 'w3', priority: 1 }),
      ];

      const result = activateWaitlist(reservation, waitlist);
      
      expect(result[0].priority).toBe(5);
      expect(result[1].priority).toBe(3);
      expect(result[2].priority).toBe(1);
    });

    it('should sort by creation date when priority is equal', () => {
      const reservation = createMockReservation();
      const waitlist: WaitlistEntry[] = [
        createMockWaitlistEntry({ 
          id: 'w1', 
          priority: 3, 
          createdAt: new Date('2026-01-03') 
        }),
        createMockWaitlistEntry({ 
          id: 'w2', 
          priority: 3, 
          createdAt: new Date('2026-01-01') 
        }),
        createMockWaitlistEntry({ 
          id: 'w3', 
          priority: 3, 
          createdAt: new Date('2026-01-02') 
        }),
      ];

      const result = activateWaitlist(reservation, waitlist);
      
      expect(result[0].id).toBe('w2'); // Earliest
      expect(result[1].id).toBe('w3');
      expect(result[2].id).toBe('w1'); // Latest
    });
  });

  describe('calculateWaitlistPriority', () => {
    it('should start with base priority of 3', () => {
      const customer: Customer = {
        id: 'c1',
        name: 'Test',
        email: 'test@test.com',
        phone: '+34 600 000 000',
        historyNoShows: 0,
        historyCompleted: 0,
        createdAt: new Date(),
      };

      const priority = calculateWaitlistPriority(customer);
      expect(priority).toBe(3);
    });

    it('should increase priority for loyal customers', () => {
      const priority = calculateWaitlistPriority(mockCustomerLoyal);
      expect(priority).toBeGreaterThan(3);
    });

    it('should add bonus for perfect history', () => {
      const customer: Customer = {
        id: 'c1',
        name: 'Test',
        email: 'test@test.com',
        phone: '+34 600 000 000',
        historyNoShows: 0,
        historyCompleted: 5,
        createdAt: new Date(),
      };

      const priority = calculateWaitlistPriority(customer);
      expect(priority).toBeGreaterThan(3);
    });

    it('should decrease priority for far future dates', () => {
      const farFuture = new Date();
      farFuture.setDate(farFuture.getDate() + 30);

      const priorityNow = calculateWaitlistPriority(mockCustomerNew, undefined, new Date());
      const priorityLater = calculateWaitlistPriority(mockCustomerNew, farFuture, new Date());

      expect(priorityLater).toBeLessThanOrEqual(priorityNow);
    });

    it('should clamp priority between 1 and 5', () => {
      const priority = calculateWaitlistPriority(mockCustomerLoyal);
      expect(priority).toBeGreaterThanOrEqual(1);
      expect(priority).toBeLessThanOrEqual(5);
    });
  });

  describe('generateWaitlistNotification', () => {
    it('should include date and time in message', () => {
      const entry = createMockWaitlistEntry();
      const slot = {
        date: new Date('2026-01-15'),
        time: '14:00',
      };

      const message = generateWaitlistNotification(entry, slot);

      expect(message).toContain('2026');
      expect(message).toContain('14:00');
    });

    it('should include confirmation instruction', () => {
      const entry = createMockWaitlistEntry();
      const slot = {
        date: new Date('2026-01-15'),
        time: '14:00',
      };

      const message = generateWaitlistNotification(entry, slot);

      expect(message.toLowerCase()).toContain('confirmar');
    });
  });

  describe('matchesSlot', () => {
    it('should return false if service does not match', () => {
      const entry = createMockWaitlistEntry({ serviceId: 's1' });
      const slot = {
        date: new Date('2026-01-15'),
        time: '10:00',
        serviceId: 's2',
      };

      expect(matchesSlot(entry, slot)).toBe(false);
    });

    it('should return true if no preferred date specified', () => {
      const entry = createMockWaitlistEntry({ 
        serviceId: 's1',
        preferredDate: undefined,
      });
      const slot = {
        date: new Date('2026-01-15'),
        time: '10:00',
        serviceId: 's1',
      };

      expect(matchesSlot(entry, slot)).toBe(true);
    });

    it('should match exact date and time', () => {
      const date = new Date('2026-01-15');
      const entry = createMockWaitlistEntry({
        serviceId: 's1',
        preferredDate: date,
        preferredTime: '10:00',
      });
      const slot = {
        date: date,
        time: '10:00',
        serviceId: 's1',
      };

      expect(matchesSlot(entry, slot)).toBe(true);
    });

    it('should not match different times', () => {
      const date = new Date('2026-01-15');
      const entry = createMockWaitlistEntry({
        serviceId: 's1',
        preferredDate: date,
        preferredTime: '10:00',
      });
      const slot = {
        date: date,
        time: '14:00',
        serviceId: 's1',
      };

      expect(matchesSlot(entry, slot)).toBe(false);
    });

    it('should match any time if no preferred time specified', () => {
      const date = new Date('2026-01-15');
      const entry = createMockWaitlistEntry({
        serviceId: 's1',
        preferredDate: date,
        preferredTime: undefined,
      });
      const slot = {
        date: date,
        time: '14:00',
        serviceId: 's1',
      };

      expect(matchesSlot(entry, slot)).toBe(true);
    });
  });
});
