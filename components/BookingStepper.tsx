'use client';

import { useState } from 'react';
import { Service } from '@/types';
import { Calendar, Clock, Users, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { focusRing } from '@/lib/utils';

interface BookingStepperProps {
  services: Service[];
  onComplete: (data: BookingFormData) => void;
}

export interface BookingFormData {
  serviceId: string;
  date: string;
  time: string;
  partySize: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  notes?: string;
}

export default function BookingStepper({ services, onComplete }: BookingStepperProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<BookingFormData>>({
    partySize: 1,
  });

  const updateFormData = (data: Partial<BookingFormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else if (isFormComplete(formData)) {
      onComplete(formData as BookingFormData);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const isFormComplete = (data: Partial<BookingFormData>): boolean => {
    return !!(
      data.serviceId &&
      data.date &&
      data.time &&
      data.partySize &&
      data.customerName &&
      data.customerEmail &&
      data.customerPhone
    );
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return !!formData.serviceId;
      case 2:
        return !!formData.date;
      case 3:
        return !!formData.time;
      case 4:
        return !!(formData.customerName && formData.customerEmail && formData.customerPhone);
      default:
        return false;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress indicator */}
      <div className="mb-8" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={4} aria-label="Progreso de reserva">
        <div className="flex items-center justify-between mb-3">
          {[1, 2, 3, 4].map(s => (
            <div
              key={s}
              className={`flex-1 h-3 rounded-full motion-safe:transition-all duration-300 ${
                s <= step ? 'bg-primary-600 dark:bg-primary-500' : 'bg-gray-200 dark:bg-gray-700'
              } ${s !== 4 ? 'mr-2' : ''}`}
              aria-label={`Paso ${s}${s <= step ? ' completado' : ''}`}
            />
          ))}
        </div>
        <div className="text-base font-semibold text-gray-900 dark:text-white">
          Paso {step} de 4
        </div>
      </div>

      {/* Steps content */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-8">
        {step === 1 && (
          <ServiceSelection
            services={services}
            selected={formData.serviceId}
            onSelect={serviceId => updateFormData({ serviceId })}
          />
        )}

        {step === 2 && (
          <DateSelection
            selected={formData.date}
            onSelect={date => updateFormData({ date })}
          />
        )}

        {step === 3 && (
          <TimeSelection
            selected={formData.time}
            partySize={formData.partySize || 1}
            onSelectTime={time => updateFormData({ time })}
            onSelectPartySize={partySize => updateFormData({ partySize })}
          />
        )}

        {step === 4 && (
          <CustomerInfo
            data={formData}
            onChange={updateFormData}
          />
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
          <Button
            onClick={handleBack}
            disabled={step === 1}
            variant="ghost"
            size="lg"
            aria-label="Volver al paso anterior"
          >
            Atrás
          </Button>

          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            variant="primary"
            size="lg"
            aria-label={step === 4 ? 'Crear reserva' : 'Ir al siguiente paso'}
          >
            {step === 4 ? 'Crear reserva' : 'Siguiente'}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function ServiceSelection({
  services,
  selected,
  onSelect,
}: {
  services: Service[];
  selected?: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Selecciona el servicio</h2>
      <div className="grid gap-4" role="radiogroup" aria-label="Servicios disponibles">
        {services.map(service => (
          <button
            key={service.id}
            onClick={() => onSelect(service.id)}
            role="radio"
            aria-checked={selected === service.id}
            className={`p-4 border-2 rounded-lg text-left motion-safe:transition-all duration-200 ${focusRing} ${
              selected === service.id
                ? 'border-primary-600 bg-primary-50 dark:border-primary-500 dark:bg-primary-950'
                : 'border-gray-300 hover:border-gray-400 dark:border-gray-600 dark:hover:border-gray-500'
            }`}
          >
            <div className="font-semibold text-lg mb-1 text-gray-900 dark:text-white">{service.name}</div>
            <div className="text-sm text-gray-700 dark:text-gray-300">
              {service.duration} minutos
              {service.price && ` • ${service.price}€`}
              {service.requiresDeposit && ' • Requiere depósito'}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function DateSelection({
  selected,
  onSelect,
}: {
  selected?: string;
  onSelect: (date: string) => void;
}) {
  const today = new Date();
  const dates = Array.from({ length: 14 }, (_, i) => {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    return date;
  });

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
        <Calendar className="w-6 h-6" aria-hidden="true" />
        Selecciona la fecha
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3" role="radiogroup" aria-label="Fechas disponibles">
        {dates.map(date => {
          const dateStr = date.toISOString().split('T')[0];
          const isSelected = selected === dateStr;

          return (
            <button
              key={dateStr}
              onClick={() => onSelect(dateStr)}
              role="radio"
              aria-checked={isSelected}
              aria-label={date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
              className={`p-4 border-2 rounded-lg motion-safe:transition-all duration-200 ${focusRing} ${
                isSelected
                  ? 'border-primary-600 bg-primary-50 dark:border-primary-500 dark:bg-primary-950'
                  : 'border-gray-300 hover:border-gray-400 dark:border-gray-600 dark:hover:border-gray-500'
              }`}
            >
              <div className="text-sm text-gray-700 dark:text-gray-300">
                {date.toLocaleDateString('es-ES', { weekday: 'short' })}
              </div>
              <div className="text-lg font-semibold text-gray-900 dark:text-white">
                {date.getDate()}
              </div>
              <div className="text-xs text-gray-700 dark:text-gray-300">
                {date.toLocaleDateString('es-ES', { month: 'short' })}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TimeSelection({
  selected,
  partySize,
  onSelectTime,
  onSelectPartySize,
}: {
  selected?: string;
  partySize: number;
  onSelectTime: (time: string) => void;
  onSelectPartySize: (size: number) => void;
}) {
  const times = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
    '19:00', '19:30', '20:00', '20:30',
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
          <Clock className="w-6 h-6" aria-hidden="true" />
          Selecciona la hora
        </h2>
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2" role="radiogroup" aria-label="Horarios disponibles">
          {times.map(time => (
            <button
              key={time}
              onClick={() => onSelectTime(time)}
              role="radio"
              aria-checked={selected === time}
              aria-label={time}
              className={`p-3 border-2 rounded-lg motion-safe:transition-all duration-200 text-sm font-medium ${focusRing} ${
                selected === time
                  ? 'border-primary-600 bg-primary-50 text-primary-900 dark:border-primary-500 dark:bg-primary-950 dark:text-white'
                  : 'border-gray-300 hover:border-gray-400 text-gray-900 dark:border-gray-600 dark:hover:border-gray-500 dark:text-white'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3 flex items-center gap-2 text-gray-900 dark:text-white">
          <Users className="w-5 h-5" aria-hidden="true" />
          Número de personas
        </h3>
        <div className="flex gap-2" role="radiogroup" aria-label="Número de personas">
          {[1, 2, 3, 4, 5, 6].map(size => (
            <button
              key={size}
              onClick={() => onSelectPartySize(size)}
              role="radio"
              aria-checked={partySize === size}
              aria-label={`${size} persona${size > 1 ? 's' : ''}`}
              className={`w-12 h-12 border-2 rounded-lg motion-safe:transition-all duration-200 text-sm font-semibold ${focusRing} ${
                partySize === size
                  ? 'border-primary-600 bg-primary-50 text-primary-900 dark:border-primary-500 dark:bg-primary-950 dark:text-white'
                  : 'border-gray-300 hover:border-gray-400 text-gray-900 dark:border-gray-600 dark:hover:border-gray-500 dark:text-white'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function CustomerInfo({
  data,
  onChange,
}: {
  data: Partial<BookingFormData>;
  onChange: (data: Partial<BookingFormData>) => void;
}) {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Información de contacto</h2>
      <div className="space-y-6">
        <Input
          label="Nombre completo"
          type="text"
          value={data.customerName || ''}
          onChange={e => onChange({ customerName: e.target.value })}
          placeholder="Juan Pérez"
          required
        />

        <Input
          label="Email"
          type="email"
          value={data.customerEmail || ''}
          onChange={e => onChange({ customerEmail: e.target.value })}
          placeholder="tu@email.com"
          required
        />

        <Input
          label="Teléfono"
          type="tel"
          value={data.customerPhone || ''}
          onChange={e => onChange({ customerPhone: e.target.value })}
          placeholder="+34 600 000 000"
          required
        />

        <Textarea
          label="Notas"
          value={data.notes || ''}
          onChange={e => onChange({ notes: e.target.value })}
          placeholder="Alguna información adicional..."
          rows={3}
          helperText="Opcional: peticiones especiales, alergias, etc."
        />
      </div>
    </div>
  );
}
