import { Reservation, Customer, RiskFactor, RiskLevel } from '@/types';

/**
 * Calculate risk score for a reservation (0-100)
 * Pure function - no side effects
 */
export function calculateRiskScore(
  reservation: Reservation,
  customer: Customer
): number {
  const factors = getRiskFactors(reservation, customer);
  
  // Base score starts at 50 (neutral)
  let score = 50;
  
  // Apply each factor's impact
  factors.forEach(factor => {
    score += factor.impact;
  });
  
  // Clamp between 0-100
  return Math.max(0, Math.min(100, score));
}

/**
 * Get risk level from score
 */
export function getRiskLevel(score: number): RiskLevel {
  if (score < 30) return 'low';
  if (score < 60) return 'medium';
  return 'high';
}

/**
 * Get all risk factors for a reservation
 */
export function getRiskFactors(
  reservation: Reservation,
  customer: Customer
): RiskFactor[] {
  const factors: RiskFactor[] = [];
  
  // Customer history
  const totalBookings = customer.historyCompleted + customer.historyNoShows;
  if (totalBookings > 0) {
    const noShowRate = customer.historyNoShows / totalBookings;
    
    if (noShowRate === 0) {
      factors.push({
        name: 'Historial perfecto',
        impact: -15,
        description: '100% de asistencia en reservas previas',
      });
    } else if (noShowRate > 0.3) {
      factors.push({
        name: 'Alto índice de ausencias',
        impact: 25,
        description: `${Math.round(noShowRate * 100)}% de no-shows históricos`,
      });
    } else if (noShowRate > 0.15) {
      factors.push({
        name: 'Ausencias previas',
        impact: 15,
        description: `${Math.round(noShowRate * 100)}% de no-shows históricos`,
      });
    }
  } else {
    factors.push({
      name: 'Cliente nuevo',
      impact: 10,
      description: 'Sin historial de reservas previas',
    });
  }
  
  // Booking timing
  const hoursUntilReservation = getHoursUntil(reservation.date, reservation.time);
  
  if (hoursUntilReservation < 24) {
    factors.push({
      name: 'Reserva de último momento',
      impact: 20,
      description: 'Creada con menos de 24h de anticipación',
    });
  } else if (hoursUntilReservation > 168) { // 1 week
    factors.push({
      name: 'Reserva anticipada',
      impact: -5,
      description: 'Creada con más de 7 días de anticipación',
    });
  }
  
  // Deposit status
  if (reservation.depositPaid) {
    factors.push({
      name: 'Depósito pagado',
      impact: -20,
      description: 'Cliente tiene compromiso financiero',
    });
  }
  
  // Confirmation status
  if (reservation.confirmedAt) {
    const hoursSinceConfirm = getHoursSince(reservation.confirmedAt);
    if (hoursSinceConfirm < 24) {
      factors.push({
        name: 'Confirmación reciente',
        impact: -10,
        description: 'Confirmada recientemente por el cliente',
      });
    }
  } else {
    const hoursSinceCreation = getHoursSince(reservation.createdAt);
    if (hoursSinceCreation > 24) {
      factors.push({
        name: 'Sin confirmar',
        impact: 15,
        description: 'No confirmada después de 24h',
      });
    }
  }
  
  // Party size for restaurants
  if (reservation.partySize >= 6) {
    factors.push({
      name: 'Grupo grande',
      impact: 10,
      description: 'Reservas de grupos tienen mayor tasa de cambios',
    });
  }
  
  return factors;
}

/**
 * Get hours until a reservation
 */
function getHoursUntil(date: Date, time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  const reservationDateTime = new Date(date);
  reservationDateTime.setHours(hours, minutes, 0, 0);
  
  const now = new Date();
  const diff = reservationDateTime.getTime() - now.getTime();
  
  return diff / (1000 * 60 * 60);
}

/**
 * Get hours since a date
 */
function getHoursSince(date: Date): number {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  return diff / (1000 * 60 * 60);
}

/**
 * Determine next action for a reservation
 */
export type NextAction = 
  | { type: 'none'; message: string }
  | { type: 'send_reminder'; reminderType: '24h' | '2h'; message: string }
  | { type: 'request_confirmation'; message: string }
  | { type: 'activate_waitlist'; message: string };

export function getNextAction(
  reservation: Reservation,
  customer: Customer
): NextAction {
  // Already cancelled or completed
  if (reservation.status === 'cancelled' || reservation.status === 'completed') {
    return { type: 'none', message: 'Reserva finalizada' };
  }
  
  // Already confirmed
  if (reservation.status === 'confirmed') {
    const hoursUntil = getHoursUntil(reservation.date, reservation.time);
    
    if (hoursUntil <= 2 && hoursUntil > 0) {
      return {
        type: 'send_reminder',
        reminderType: '2h',
        message: 'Enviar recordatorio 2h antes',
      };
    }
    
    if (hoursUntil <= 24 && hoursUntil > 2) {
      return {
        type: 'send_reminder',
        reminderType: '24h',
        message: 'Enviar recordatorio 24h antes',
      };
    }
    
    return { type: 'none', message: 'Reserva confirmada, pendiente recordatorios' };
  }
  
  // Not confirmed yet
  const hoursUntil = getHoursUntil(reservation.date, reservation.time);
  const hoursSinceCreation = getHoursSince(reservation.createdAt);
  
  if (hoursUntil < 0) {
    // Reservation time has passed without confirmation
    return {
      type: 'activate_waitlist',
      message: 'Hora pasada sin confirmación - activar waitlist',
    };
  }
  
  if (hoursSinceCreation > 24 && !reservation.confirmedAt) {
    return {
      type: 'request_confirmation',
      message: 'Solicitar confirmación - más de 24h sin respuesta',
    };
  }
  
  if (hoursUntil <= 24) {
    return {
      type: 'request_confirmation',
      message: 'Solicitar confirmación urgente - menos de 24h',
    };
  }
  
  return { type: 'none', message: 'Pendiente confirmación inicial' };
}
