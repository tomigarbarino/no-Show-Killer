import { describe, it, expect } from 'vitest';
import { mockCustomers, mockReservations } from '@/lib/data/mockData';
import { calculateRiskScore, getNextAction } from '@/lib/risk/riskEngine';
import { activateWaitlist } from '@/lib/waitlist/waitlistEngine';

describe('Integration: Cancellation -> Waitlist Flow', () => {
  it('should activate waitlist when reservation is cancelled', () => {
    // Simular cancelación de reserva
    const cancelledReservation = mockReservations[0];
    cancelledReservation.status = 'cancelled';
    cancelledReservation.cancelledAt = new Date();

    // Obtener lista de espera elegible
    const waitlist = [
      {
        id: 'w1',
        customerId: 'c1',
        serviceId: cancelledReservation.serviceId,
        partySize: 1,
        priority: 5,
        createdAt: new Date('2026-01-01'),
      },
      {
        id: 'w2',
        customerId: 'c2',
        serviceId: cancelledReservation.serviceId,
        partySize: 1,
        priority: 3,
        createdAt: new Date('2026-01-02'),
      },
    ];

    // Activar waitlist
    const eligible = activateWaitlist(cancelledReservation, waitlist);

    // Verificar que se obtienen los candidatos correctos
    expect(eligible).toHaveLength(2);
    expect(eligible[0].priority).toBe(5); // Highest priority first
    expect(eligible[0].serviceId).toBe(cancelledReservation.serviceId);
  });

  it('should generate event and trigger next action for high-risk reservation', () => {
    // Simular reserva de alto riesgo
    const highRiskCustomer = mockCustomers.find(c => c.historyNoShows > 2);
    
    if (!highRiskCustomer) {
      // Skip if no risky customer in mock data
      return;
    }

    const reservation = mockReservations.find(r => 
      r.customerId === highRiskCustomer.id
    );

    if (!reservation) {
      return;
    }

    // Calcular riesgo
    const score = calculateRiskScore(reservation, highRiskCustomer);
    expect(score).toBeGreaterThan(60);

    // Obtener acción recomendada
    const action = getNextAction(reservation, highRiskCustomer);
    expect(['request_confirmation', 'activate_waitlist']).toContain(action.type);
  });

  it('should handle complete booking lifecycle', () => {
    // 1. Nueva reserva
    const customer = mockCustomers[0];
    const newReservation = {
      id: 'test-r1',
      customerId: customer.id,
      serviceId: 's1',
      date: new Date('2026-01-20'),
      time: '10:00',
      partySize: 2,
      status: 'pending' as const,
      riskLevel: 'low' as const,
      riskScore: 0,
      depositPaid: false,
      createdAt: new Date(),
    };

    // 2. Calcular riesgo
    const riskScore = calculateRiskScore(newReservation, customer);
    expect(riskScore).toBeGreaterThanOrEqual(0);
    expect(riskScore).toBeLessThanOrEqual(100);

    // 3. Determinar siguiente acción
    const nextAction = getNextAction(newReservation, customer);
    expect(nextAction).toBeDefined();
    expect(nextAction.message).toBeTruthy();

    // 4. Simular confirmación
    const confirmedReservation = {
      ...newReservation,
      status: 'confirmed' as const,
      confirmedAt: new Date(),
    };

    const confirmedAction = getNextAction(confirmedReservation, customer);
    expect(['none', 'send_reminder']).toContain(confirmedAction.type);
  });
});
