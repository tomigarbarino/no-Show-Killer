'use client';

import { useState } from 'react';
import { mockReservations, mockCustomers, mockServices, mockWaitlist, getCustomerById, getServiceById } from '@/lib/data/mockData';
import { getNextAction } from '@/lib/risk/riskEngine';
import RiskMeter from '@/components/RiskMeter';
import WaitlistDrawer from '@/components/WaitlistDrawer';
import DemoHeader from '@/components/DemoHeader';
import FlowModal from '@/components/FlowModal';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Calendar, Clock, User, AlertCircle, CheckCircle2, XCircle, Users, Bell, Send } from 'lucide-react';
import { formatDate, cn } from '@/lib/utils';

export default function DashboardPage() {
  const [selectedDate] = useState(new Date('2026-01-08'));
  const [showWaitlist, setShowWaitlist] = useState(false);
  const [showFlowModal, setShowFlowModal] = useState(false);
  
  const todayReservations = mockReservations.filter(
    r => r.date.toDateString() === selectedDate.toDateString()
  );

  const stats = {
    total: todayReservations.length,
    confirmed: todayReservations.filter(r => r.status === 'confirmed').length,
    pending: todayReservations.filter(r => r.status === 'pending').length,
    highRisk: todayReservations.filter(r => r.riskLevel === 'high').length,
  };

  // Top 3 waitlist for quick preview
  const topWaitlist = mockWaitlist.slice(0, 3);

  return (
    <>
      <DemoHeader onShowFlow={() => setShowFlowModal(true)} />
      <FlowModal isOpen={showFlowModal} onClose={() => setShowFlowModal(false)} />

      <main className="min-h-screen p-8 bg-zinc-950">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Hero KPIs - 3 cards grandes */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card variant="glass" className="group p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 bg-accent-cyan/10 rounded-xl group-hover:bg-accent-cyan/20 motion-safe:transition-colors">
                  <Calendar className="w-6 h-6 text-accent-cyan" aria-hidden="true" />
                </div>
                <Badge variant="info" size="sm">hoy</Badge>
              </div>
              <div className="space-y-2">
                <div className="text-5xl font-bold text-zinc-50">{stats.total}</div>
                <div className="text-sm font-medium text-zinc-400">Reservas programadas</div>
              </div>
            </Card>

            <Card variant="glass" className="group p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 bg-risk-low/10 rounded-xl group-hover:bg-risk-low/20 motion-safe:transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-risk-low" aria-hidden="true" />
                </div>
                <Badge variant="success" size="sm">+{Math.round((stats.confirmed/stats.total) * 100)}%</Badge>
              </div>
              <div className="space-y-2">
                <div className="text-5xl font-bold text-zinc-50">{stats.confirmed}</div>
                <div className="text-sm font-medium text-zinc-400">Confirmadas</div>
              </div>
            </Card>

            <Card variant="glass" className="group p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 bg-risk-high/10 rounded-xl group-hover:bg-risk-high/20 motion-safe:transition-colors">
                  <AlertCircle className="w-6 h-6 text-risk-high" aria-hidden="true" />
                </div>
                <Badge variant="danger" glow size="sm">{stats.highRisk}</Badge>
              </div>
              <div className="space-y-2">
                <div className="text-5xl font-bold text-zinc-50">{stats.pending}</div>
                <div className="text-sm font-medium text-zinc-400">Requieren atención</div>
              </div>
            </Card>
          </div>

          {/* Main content: Agenda + Waitlist */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Agenda de Hoy */}
            <div className="lg:col-span-2 space-y-4">
              <Card variant="glass">
                <div className="p-6 border-b border-zinc-800/50">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-zinc-50 mb-1">
                        Agenda de Hoy
                      </h2>
                      <p className="text-sm text-zinc-400">
                        {formatDate(selectedDate)}
                      </p>
                    </div>
                    <Button
                      onClick={() => setShowWaitlist(true)}
                      variant="secondary"
                      size="sm"
                    >
                      <Users className="w-4 h-4" aria-hidden="true" />
                      Ver waitlist ({mockWaitlist.length})
                    </Button>
                  </div>
                </div>

                <div className="divide-y divide-zinc-800/50">
                  {todayReservations.length === 0 ? (
                    <div className="p-12 text-center text-zinc-500">
                      No hay reservas para este día
                    </div>
                  ) : (
                  todayReservations
                    .sort((a, b) => a.time.localeCompare(b.time))
                    .map(reservation => {
                      const customer = getCustomerById(reservation.customerId);
                      const service = getServiceById(reservation.serviceId);
                      const nextAction = customer ? getNextAction(reservation, customer) : null;

                      return (
                        <ReservationCard
                          key={reservation.id}
                          reservation={reservation}
                          customer={customer}
                          service={service}
                          nextAction={nextAction}
                        />
                      );
                    })
                  )}
                </div>
              </Card>
            </div>

            {/* Waitlist Panel */}
            <div className="space-y-4">
              <Card variant="glass" className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-zinc-50">Waitlist</h3>
                  <Badge variant="info" size="sm">{mockWaitlist.length} activos</Badge>
                </div>

                <div className="space-y-4 mb-6">
                  {topWaitlist.map(entry => {
                    const customer = getCustomerById(entry.customerId);
                    const service = getServiceById(entry.serviceId);
                    
                    return (
                      <div key={entry.id} className="p-3 bg-zinc-900/50 border border-zinc-800 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div className="text-sm font-semibold text-zinc-200">
                            {customer?.name || 'N/A'}
                          </div>
                          <Badge variant="info" size="sm">{entry.partySize}p</Badge>
                        </div>
                        <div className="text-xs text-zinc-400">
                          {service?.name || 'N/A'} • {entry.preferredDate?.toLocaleDateString('es-AR') || 'Flexible'}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <Button
                  onClick={() => setShowWaitlist(true)}
                  variant="primary"
                  className="w-full"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  Enviar ofertas disponibles
                </Button>
              </Card>

              <ActionPanel />
            </div>
          </div>
        </div>

        {showWaitlist && (
          <WaitlistDrawer
            entries={mockWaitlist}
            customers={mockCustomers}
            services={mockServices}
            onClose={() => setShowWaitlist(false)}
            onNotify={entryId => {
              console.log('Notify waitlist entry:', entryId);
            }}
          />
        )}
      </main>
    </>
  );
}


function ReservationCard({ reservation, customer, service, nextAction }: any) {
  const statusIcons: Record<string, React.ReactNode> = {
    pending: <Clock className="w-4 h-4 text-risk-medium" aria-hidden="true" />,
    confirmed: <CheckCircle2 className="w-4 h-4 text-risk-low" aria-hidden="true" />,
    cancelled: <XCircle className="w-4 h-4 text-zinc-500" aria-hidden="true" />,
    'no-show': <AlertCircle className="w-4 h-4 text-risk-high" aria-hidden="true" />,
    completed: <CheckCircle2 className="w-4 h-4 text-zinc-500" aria-hidden="true" />,
  };

  const statusLabels: Record<string, string> = {
    pending: 'Pendiente',
    confirmed: 'Confirmada',
    cancelled: 'Cancelada',
    'no-show': 'No-show',
    completed: 'Completada',
  };

  return (
    <div className="p-6 hover:bg-zinc-900/50 motion-safe:transition-colors">
      <div className="flex items-start gap-4">
        <div className="text-center min-w-[60px]">
          <div className="text-2xl font-bold text-zinc-50">{reservation.time}</div>
          <div className="text-xs text-zinc-500">
            {service?.duration || 30}min
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <User className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                <span className="font-semibold text-zinc-50">{customer?.name || 'N/A'}</span>
                <span className="flex items-center gap-1 text-sm text-zinc-400">
                  {statusIcons[reservation.status]}
                  {statusLabels[reservation.status]}
                </span>
              </div>
              <div className="text-sm text-zinc-400">
                {service?.name || 'N/A'} • {reservation.partySize} persona{reservation.partySize > 1 ? 's' : ''}
              </div>
            </div>
          </div>

          <div className="mb-3">
            <RiskMeter
              score={reservation.riskScore}
              level={reservation.riskLevel}
              size="sm"
              showLabel={false}
            />
          </div>

          {nextAction && nextAction.type !== 'none' && (
            <div className="flex items-center gap-2 text-sm">
              <Bell className="w-4 h-4 text-accent-cyan" aria-hidden="true" />
              <span className="text-accent-cyan font-medium">
                {nextAction.message}
              </span>
            </div>
          )}

          {reservation.notes && (
            <div className="mt-2 text-sm text-zinc-500 italic">
              {reservation.notes}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ActionPanel() {
  return (
    <Card variant="glass" className="p-6">
      <h3 className="font-bold text-zinc-50 mb-4">Acciones rápidas</h3>
      
      <div className="space-y-3">
        <button 
          className="w-full px-4 py-3 text-left bg-zinc-900/50 border border-zinc-700 rounded-lg hover:border-accent-lime motion-safe:transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          aria-label="Enviar recordatorios 24 horas antes"
        >
          <div className="font-medium text-zinc-200 flex items-center gap-2">
            <Bell className="w-4 h-4" aria-hidden="true" />
            Enviar recordatorios 24h
          </div>
          <div className="text-sm text-zinc-500 mt-1">
            3 reservas elegibles
          </div>
        </button>

        <button 
          className="w-full px-4 py-3 text-left bg-zinc-900/50 border border-zinc-700 rounded-lg hover:border-accent-cyan motion-safe:transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          aria-label="Solicitar confirmaciones pendientes"
        >
          <div className="font-medium text-zinc-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            Solicitar confirmaciones
          </div>
          <div className="text-sm text-zinc-500 mt-1">
            2 reservas sin confirmar
          </div>
        </button>

        <button 
          className="w-full px-4 py-3 text-left bg-zinc-900/50 border border-zinc-700 rounded-lg hover:border-accent-amber motion-safe:transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-amber focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          aria-label="Llenar huecos disponibles con waitlist"
        >
          <div className="font-medium text-zinc-200 flex items-center gap-2">
            <Users className="w-4 h-4" aria-hidden="true" />
            Llenar huecos disponibles
          </div>
          <div className="text-sm text-zinc-500 mt-1">
            Notificar waitlist
          </div>
        </button>
      </div>
    </Card>
  );
}

