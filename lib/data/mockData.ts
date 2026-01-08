import { Customer, Service, Reservation, WaitlistEntry } from '@/types';

// MOCK DATA - Clearly labeled for demo purposes

export const mockCustomers: Customer[] = [
  {
    id: 'c1',
    name: 'María García',
    email: 'maria@example.com',
    phone: '+34 600 123 456',
    historyNoShows: 0,
    historyCompleted: 15,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: 'c2',
    name: 'Juan Pérez',
    email: 'juan@example.com',
    phone: '+34 600 234 567',
    historyNoShows: 2,
    historyCompleted: 8,
    createdAt: new Date('2024-03-20'),
  },
  {
    id: 'c3',
    name: 'Ana López',
    email: 'ana@example.com',
    phone: '+34 600 345 678',
    historyNoShows: 0,
    historyCompleted: 0,
    createdAt: new Date('2026-01-05'),
  },
  {
    id: 'c4',
    name: 'Carlos Ruiz',
    email: 'carlos@example.com',
    phone: '+34 600 456 789',
    historyNoShows: 4,
    historyCompleted: 6,
    createdAt: new Date('2023-11-10'),
  },
];

export const mockServices: Service[] = [
  {
    id: 's1',
    name: 'Corte de cabello',
    duration: 30,
    businessType: 'barber',
    requiresDeposit: false,
    price: 20,
  },
  {
    id: 's2',
    name: 'Corte + Barba',
    duration: 45,
    businessType: 'barber',
    requiresDeposit: false,
    price: 30,
  },
  {
    id: 's3',
    name: 'Consulta médica',
    duration: 30,
    businessType: 'clinic',
    requiresDeposit: true,
    price: 60,
  },
  {
    id: 's4',
    name: 'Mesa para 2',
    duration: 90,
    businessType: 'restaurant',
    requiresDeposit: false,
  },
  {
    id: 's5',
    name: 'Mesa para 4',
    duration: 120,
    businessType: 'restaurant',
    requiresDeposit: false,
  },
];

export const mockReservations: Reservation[] = [
  {
    id: 'r1',
    customerId: 'c1',
    serviceId: 's1',
    date: new Date('2026-01-08'),
    time: '10:00',
    partySize: 1,
    status: 'confirmed',
    riskLevel: 'low',
    riskScore: 15,
    confirmedAt: new Date('2026-01-07T14:30:00'),
    depositPaid: false,
    createdAt: new Date('2026-01-06'),
  },
  {
    id: 'r2',
    customerId: 'c2',
    serviceId: 's2',
    date: new Date('2026-01-08'),
    time: '11:30',
    partySize: 1,
    status: 'pending',
    riskLevel: 'medium',
    riskScore: 55,
    depositPaid: false,
    createdAt: new Date('2026-01-07'),
  },
  {
    id: 'r3',
    customerId: 'c3',
    serviceId: 's3',
    date: new Date('2026-01-08'),
    time: '14:00',
    partySize: 1,
    status: 'pending',
    riskLevel: 'high',
    riskScore: 75,
    depositPaid: false,
    createdAt: new Date('2026-01-08T08:00:00'),
    notes: 'Cliente nuevo, reserva del mismo día',
  },
  {
    id: 'r4',
    customerId: 'c4',
    serviceId: 's4',
    date: new Date('2026-01-08'),
    time: '20:00',
    partySize: 2,
    status: 'pending',
    riskLevel: 'high',
    riskScore: 80,
    depositPaid: false,
    createdAt: new Date('2026-01-08T10:00:00'),
  },
];

export const mockWaitlist: WaitlistEntry[] = [
  {
    id: 'w1',
    customerId: 'c1',
    serviceId: 's1',
    preferredDate: new Date('2026-01-08'),
    preferredTime: '15:00',
    partySize: 1,
    priority: 5,
    createdAt: new Date('2026-01-07'),
  },
  {
    id: 'w2',
    customerId: 'c2',
    serviceId: 's4',
    preferredDate: new Date('2026-01-08'),
    partySize: 2,
    priority: 3,
    createdAt: new Date('2026-01-06'),
  },
];

// Helper functions to access mock data
export function getCustomerById(id: string): Customer | undefined {
  return mockCustomers.find(c => c.id === id);
}

export function getServiceById(id: string): Service | undefined {
  return mockServices.find(s => s.id === id);
}

export function getReservationById(id: string): Reservation | undefined {
  return mockReservations.find(r => r.id === id);
}

export function getReservationsByDate(date: Date): Reservation[] {
  return mockReservations.filter(r => 
    r.date.toDateString() === date.toDateString()
  );
}

export function getWaitlistByService(serviceId: string): WaitlistEntry[] {
  return mockWaitlist.filter(w => w.serviceId === serviceId)
    .sort((a, b) => b.priority - a.priority);
}
