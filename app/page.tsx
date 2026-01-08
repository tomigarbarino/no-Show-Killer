'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, AlertTriangle, Clock, TrendingDown, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import DemoHeader from '@/components/DemoHeader';
import FlowModal from '@/components/FlowModal';

export default function HomePage() {
  const [showFlowModal, setShowFlowModal] = useState(false);

  return (
    <>
      <DemoHeader onShowFlow={() => setShowFlowModal(true)} />
      <FlowModal isOpen={showFlowModal} onClose={() => setShowFlowModal(false)} />
      
      <main className="min-h-screen p-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero KPIs */}
          <div className="grid md:grid-cols-3 gap-6 mb-12 animate-slide-up">
            <Card variant="glass" className="group">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-5 h-5 text-accent-cyan" aria-hidden="true" />
                    <span className="text-sm font-medium text-zinc-400">Reservas hoy</span>
                  </div>
                  <div className="text-4xl font-bold text-zinc-50 mb-1">24</div>
                  <div className="flex items-center gap-2">
                    <Badge variant="success" size="sm">+12%</Badge>
                    <span className="text-xs text-zinc-400">vs ayer</span>
                  </div>
                </div>
                <div className="p-3 bg-accent-cyan/10 rounded-xl group-hover:bg-accent-cyan/20 motion-safe:transition-colors">
                  <Calendar className="w-6 h-6 text-accent-cyan" aria-hidden="true" />
                </div>
              </div>
            </Card>

            <Card variant="glass" className="group">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-5 h-5 text-risk-high" aria-hidden="true" />
                    <span className="text-sm font-medium text-zinc-400">Riesgo alto</span>
                  </div>
                  <div className="text-4xl font-bold text-zinc-50 mb-1">3</div>
                  <div className="flex items-center gap-2">
                    <Badge variant="danger" size="sm" glow>Requiere acción</Badge>
                  </div>
                </div>
                <div className="p-3 bg-risk-high/10 rounded-xl group-hover:bg-risk-high/20 motion-safe:transition-colors">
                  <AlertTriangle className="w-6 h-6 text-risk-high" aria-hidden="true" />
                </div>
              </div>
            </Card>

            <Card variant="glass" className="group">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-5 h-5 text-accent-lime" aria-hidden="true" />
                    <span className="text-sm font-medium text-zinc-400">Huecos disponibles</span>
                  </div>
                  <div className="text-4xl font-bold text-zinc-50 mb-1">5</div>
                  <div className="flex items-center gap-2">
                    <Badge variant="info" size="sm">Llenar con waitlist</Badge>
                  </div>
                </div>
                <div className="p-3 bg-accent-lime/10 rounded-xl group-hover:bg-accent-lime/20 motion-safe:transition-colors">
                  <Clock className="w-6 h-6 text-accent-lime" aria-hidden="true" />
                </div>
              </div>
            </Card>
          </div>

          {/* Secondary KPI */}
          <div className="mb-12">
            <Card variant="glass" className="p-8">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <TrendingDown className="w-6 h-6 text-risk-low" aria-hidden="true" />
                    <span className="text-lg font-semibold text-zinc-300">Tasa de ausencias</span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-5xl font-bold text-risk-low">8%</span>
                    <Badge variant="success" size="md">-40% este mes</Badge>
                  </div>
                  <p className="text-sm text-zinc-400 mt-2">
                    Reducción significativa gracias a confirmaciones automatizadas
                  </p>
                </div>
                <div className="hidden md:block">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-risk-low/20 to-transparent flex items-center justify-center">
                    <TrendingDown className="w-16 h-16 text-risk-low" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/booking"
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 rounded-xl"
            >
              <Card variant="glass" className="p-8 h-full motion-safe:hover:-translate-y-1 motion-safe:transition-all hover:shadow-glow-lime">
                <h2 className="text-3xl font-bold mb-3 text-zinc-50 group-hover:text-accent-lime motion-safe:transition-colors">
                  Nueva Reserva
                </h2>
                <p className="text-base text-zinc-300 leading-relaxed mb-4">
                  Crear reserva con análisis de riesgo automático y recomendaciones inteligentes
                </p>
                <div className="flex items-center gap-2 text-accent-lime">
                  <span className="text-sm font-semibold">Comenzar</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 motion-safe:transition-transform" aria-hidden="true" />
                </div>
              </Card>
            </Link>

            <Link
              href="/dashboard"
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 rounded-xl"
            >
              <Card variant="glass" className="p-8 h-full motion-safe:hover:-translate-y-1 motion-safe:transition-all hover:shadow-glow-cyan">
                <h2 className="text-3xl font-bold mb-3 text-zinc-50 group-hover:text-accent-cyan motion-safe:transition-colors">
                  Dashboard
                </h2>
                <p className="text-base text-zinc-300 leading-relaxed mb-4">
                  Gestiona reservas, confirmaciones y activa la lista de espera en tiempo real
                </p>
                <div className="flex items-center gap-2 text-accent-cyan">
                  <span className="text-sm font-semibold">Ver agenda</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 motion-safe:transition-transform" aria-hidden="true" />
                </div>
              </Card>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
