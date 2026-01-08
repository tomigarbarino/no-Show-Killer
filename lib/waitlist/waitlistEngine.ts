import { WaitlistEntry, Reservation, Customer } from '@/types';

/**
 * Activate waitlist when a slot becomes available
 */
export function activateWaitlist(
  cancelledReservation: Reservation,
  waitlist: WaitlistEntry[]
): WaitlistEntry[] {
  // Filter waitlist for matching service
  const eligibleEntries = waitlist.filter(
    entry => entry.serviceId === cancelledReservation.serviceId
  );
  
  // Sort by priority (high to low) then by created date (early to late)
  const sorted = eligibleEntries.sort((a, b) => {
    if (b.priority !== a.priority) {
      return b.priority - a.priority;
    }
    return a.createdAt.getTime() - b.createdAt.getTime();
  });
  
  return sorted;
}

/**
 * Calculate waitlist priority based on customer and preferences
 */
export function calculateWaitlistPriority(
  customer: Customer,
  preferredDate?: Date,
  currentDate: Date = new Date()
): number {
  let priority = 3; // Base priority (1-5 scale)
  
  // Customer loyalty bonus
  const totalBookings = customer.historyCompleted + customer.historyNoShows;
  if (totalBookings >= 10) {
    priority += 1;
  }
  
  // Perfect history bonus
  if (customer.historyNoShows === 0 && customer.historyCompleted > 0) {
    priority += 1;
  }
  
  // Urgency penalty (if preferred date is far in the future)
  if (preferredDate) {
    const daysUntil = Math.floor(
      (preferredDate.getTime() - currentDate.getTime()) / (1000 * 60 * 60 * 24)
    );
    if (daysUntil > 14) {
      priority -= 1;
    }
  }
  
  // Clamp between 1-5
  return Math.max(1, Math.min(5, priority));
}

/**
 * Generate notification message for waitlist
 */
export function generateWaitlistNotification(
  entry: WaitlistEntry,
  availableSlot: { date: Date; time: string }
): string {
  return `Hola! Se ha liberado un espacio para ${availableSlot.date.toLocaleDateString('es-ES')} a las ${availableSlot.time}. ¿Te gustaría reservarlo? Responde CONFIRMAR para asegurar tu lugar.`;
}

/**
 * Check if waitlist entry matches available slot
 */
export function matchesSlot(
  entry: WaitlistEntry,
  slot: { date: Date; time: string; serviceId: string }
): boolean {
  // Must match service
  if (entry.serviceId !== slot.serviceId) {
    return false;
  }
  
  // If no preferred date, any slot works
  if (!entry.preferredDate) {
    return true;
  }
  
  // Check if slot date matches preferred date
  const slotDate = slot.date.toDateString();
  const preferredDate = entry.preferredDate.toDateString();
  
  if (slotDate !== preferredDate) {
    return false;
  }
  
  // If no preferred time, any time on that date works
  if (!entry.preferredTime) {
    return true;
  }
  
  // Check if times match
  return entry.preferredTime === slot.time;
}
