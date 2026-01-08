'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import BookingStepper, { BookingFormData } from '@/components/BookingStepper';
import RiskMeter from '@/components/RiskMeter';
import RiskFactorsList from '@/components/RiskFactorsList';
import { Button } from '@/components/ui/Button';
import { mockServices, mockCustomers } from '@/lib/data/mockData';
import { calculateRiskScore, getRiskLevel, getRiskFactors } from '@/lib/risk/riskEngine';
import { Reservation, Customer } from '@/types';
import { CheckCircle2 } from 'lucide-react';

export default function BookingPage() {
  const router = useRouter();
  const [showResults, setShowResults] = useState(false);
  const [createdReservation, setCreatedReservation] = useState<{
    reservation: Reservation;
    customer: Customer;
  } | null>(null);

  const handleBookingComplete = (formData: BookingFormData) => {
    let customer = mockCustomers.find(c => c.email === formData.customerEmail);
    
    if (!customer) {
      customer = {
        id: `c${Date.now()}`,
        name: formData.customerName,
        email: formData.customerEmail,
        phone: formData.customerPhone,
        historyNoShows: 0,
        historyCompleted: 0,
        createdAt: new Date(),
      };
    }

    const reservation: Reservation = {
      id: `r${Date.now()}`,
      customerId: customer.id,
      serviceId: formData.serviceId,
      date: new Date(formData.date),
      time: formData.time,
      partySize: formData.partySize,
      status: 'pending',
      riskLevel: 'low',
      riskScore: 0,
      depositPaid: false,
      createdAt: new Date(),
      notes: formData.notes,
    };

    const score = calculateRiskScore(reservation, customer);
    const level = getRiskLevel(score);
    
    reservation.riskScore = score;
    reservation.riskLevel = level;

    setCreatedReservation({ reservation, customer });
    setShowResults(true);
  };

  if (showResults && createdReservation) {
    const { reservation, customer } = createdReservation;
    const factors = getRiskFactors(reservation, customer);
    const service = mockServices.find(s => s.id === reservation.serviceId);

    return (
      <main className="min-h-screen p-8 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8">
            <div className="text-center mb-8">
              <CheckCircle2 className="w-16 h-16 text-green-600 dark:text-green-500 mx-auto mb-4" aria-hidden="true" />
                <h1 className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">Reserva creada</h1>
                <p className="text-base text-gray-700 dark:text-gray-300">
                  Hemos analizado el riesgo de no-show para esta reserva
                </p>
              </div>

              <div className="space-y-6">
                <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 space-y-2">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-700 dark:text-gray-400">Cliente:</span>
                      <div className="font-medium text-gray-900 dark:text-white">{customer.name}</div>
                    </div>
                    <div>
                      <span className="text-gray-700 dark:text-gray-400">Servicio:</span>
                      <div className="font-medium text-gray-900 dark:text-white">{service?.name}</div>
                    </div>
                    <div>
                      <span className="text-gray-700 dark:text-gray-400">Fecha:</span>
                      <div className="font-medium text-gray-900 dark:text-white">
                        {reservation.date.toLocaleDateString('es-ES')}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-700 dark:text-gray-400">Hora:</span>
                      <div className="font-medium text-gray-900 dark:text-white">{reservation.time}</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">Análisis de riesgo</h3>
                  <RiskMeter
                    score={reservation.riskScore}
                    level={reservation.riskLevel}
                    size="lg"
                  />
                </div>

                <RiskFactorsList factors={factors} />

                <div className="p-4 bg-primary-50 border border-primary-200 rounded-lg dark:bg-primary-950 dark:border-primary-800">
                  <h3 className="font-semibold text-primary-900 dark:text-primary-100 mb-2">
                    Acciones recomendadas
                  </h3>
                  <ul className="space-y-1 text-sm text-primary-800 dark:text-primary-200">
                    {reservation.riskLevel === 'high' && (
                      <>
                        <li>• Solicitar confirmación inmediata</li>
                        <li>• Considerar depósito o hold de tarjeta</li>
                        <li>• Enviar recordatorios 24h y 2h antes</li>
                      </>
                    )}
                    {reservation.riskLevel === 'medium' && (
                      <>
                        <li>• Enviar confirmación por email</li>
                        <li>• Recordatorios automáticos 24h antes</li>
                      </>
                    )}
                    {reservation.riskLevel === 'low' && (
                      <>
                        <li>• Enviar confirmación por email</li>
                        <li>• Recordatorio 24h antes</li>
                      </>
                    )}
                  </ul>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={() => router.push('/dashboard')}
                    variant="primary"
                    size="lg"
                    className="flex-1"
                  >
                    Ver dashboard
                  </Button>
                  <Button
                    onClick={() => {
                      setShowResults(false);
                      setCreatedReservation(null);
                    }}
                    variant="secondary"
                    size="lg"
                    className="flex-1"
                  >
                    Nueva reserva
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </main>
      );
  }

  return (
    <main className="min-h-screen p-8 bg-gray-50 dark:bg-gray-900">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">Nueva reserva</h1>
        <p className="text-base text-gray-700 dark:text-gray-300">
          Crea una reserva y analiza automáticamente el riesgo de no-show
        </p>
      </div>

      <BookingStepper
        services={mockServices}
        onComplete={handleBookingComplete}
      />
    </main>
  );
}
