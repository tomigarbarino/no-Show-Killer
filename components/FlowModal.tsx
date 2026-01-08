'use client';

import { X, CheckCircle2, Clock, Bell, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface FlowModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FlowModal({ isOpen, onClose }: FlowModalProps) {
  if (!isOpen) return null;

  const timelineSteps = [
    {
      icon: CheckCircle2,
      title: 'Confirmación Inicial',
      description: 'Email + SMS inmediato tras la reserva',
      time: 'T+0',
      color: 'accent-lime',
    },
    {
      icon: Bell,
      title: 'Recordatorio 24h',
      description: 'Confirmación solicitada con link directo',
      time: 'T-24h',
      color: 'accent-cyan',
    },
    {
      icon: Clock,
      title: 'Recordatorio 2h',
      description: 'Último aviso para confirmar asistencia',
      time: 'T-2h',
      color: 'accent-amber',
    },
    {
      icon: Users,
      title: 'Waitlist Fill',
      description: 'Si cancela, oferta automática a lista de espera',
      time: 'On cancel',
      color: 'risk-high',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl mx-4 bg-zinc-900 border border-zinc-700 rounded-2xl shadow-elevated animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-800">
          <div>
            <h2 className="text-2xl font-bold text-zinc-50">Flujo de Confirmación</h2>
            <p className="text-sm text-zinc-400 mt-1">Timeline automatizado de recordatorios</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-zinc-800 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5 text-zinc-400" />
          </button>
        </div>

        {/* Timeline */}
        <div className="p-8">
          <div className="relative space-y-8">
            {/* Vertical line */}
            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gradient-to-b from-accent-lime via-accent-cyan to-risk-high" />

            {timelineSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative flex items-start gap-4">
                  {/* Icon */}
                  <div
                    className={cn(
                      'relative z-10 flex items-center justify-center w-12 h-12 rounded-full',
                      'bg-zinc-900 border-2',
                      step.color === 'accent-lime' && 'border-accent-lime text-accent-lime',
                      step.color === 'accent-cyan' && 'border-accent-cyan text-accent-cyan',
                      step.color === 'accent-amber' && 'border-accent-amber text-accent-amber',
                      step.color === 'risk-high' && 'border-risk-high text-risk-high'
                    )}
                  >
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-zinc-50">{step.title}</h3>
                      <span className="text-xs font-mono text-zinc-400 bg-zinc-800 px-2 py-1 rounded">
                        {step.time}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-300">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-zinc-800 bg-zinc-900/50">
          <Button onClick={onClose} variant="secondary" size="md">
            Cerrar
          </Button>
          <Button variant="primary" size="md">
            Ver Ejemplo Real
          </Button>
        </div>
      </div>
    </div>
  );
}
