// Core domain types
export type RiskLevel = 'low' | 'medium' | 'high';

export type ReservationStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'cancelled' 
  | 'no-show' 
  | 'completed';

export type ReminderType = 'immediate' | '24h' | '2h' | 'recontact';

export type BusinessType = 'clinic' | 'restaurant' | 'barber' | 'other';

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  historyNoShows: number;
  historyCompleted: number;
  createdAt: Date;
}

export interface Service {
  id: string;
  name: string;
  duration: number; // minutes
  businessType: BusinessType;
  requiresDeposit: boolean;
  price?: number;
}

export interface Reservation {
  id: string;
  customerId: string;
  serviceId: string;
  date: Date;
  time: string; // HH:MM format
  partySize: number;
  status: ReservationStatus;
  riskLevel: RiskLevel;
  riskScore: number; // 0-100
  confirmedAt?: Date;
  cancelledAt?: Date;
  notes?: string;
  depositPaid: boolean;
  createdAt: Date;
}

export interface RiskFactor {
  name: string;
  impact: number; // -10 to +10
  description: string;
}

export interface WaitlistEntry {
  id: string;
  customerId: string;
  serviceId: string;
  preferredDate?: Date;
  preferredTime?: string;
  partySize: number;
  priority: number; // 1-5
  createdAt: Date;
  notifiedAt?: Date;
}

export interface ReminderEvent {
  id: string;
  reservationId: string;
  type: ReminderType;
  scheduledFor: Date;
  sentAt?: Date;
  responseReceived: boolean;
  responseType?: 'confirmed' | 'cancelled' | 'no-response';
}

export interface TimeSlot {
  time: string;
  available: boolean;
  reservationId?: string;
}

export interface DaySchedule {
  date: Date;
  slots: TimeSlot[];
  totalCapacity: number;
  bookedCount: number;
  availableCount: number;
}
