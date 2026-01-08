'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useState } from 'react';

interface DemoHeaderProps {
  onShowFlow?: () => void;
}

export default function DemoHeader({ onShowFlow }: DemoHeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Left: Branding */}
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-zinc-50 tracking-tight">
                No-Show Killer
              </h1>
              <p className="text-sm text-zinc-400 mt-0.5">
                Reducí ausencias con confirmaciones, recordatorios y lista de espera
              </p>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            <Badge variant="info" size="sm">
              <Sparkles className="w-3 h-3 mr-1" aria-hidden="true" />
              Concept Build
            </Badge>

            {onShowFlow && (
              <Button
                onClick={onShowFlow}
                variant="ghost"
                size="sm"
              >
                Ver Flujo
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            )}

            <Link href="/booking">
              <Button variant="primary" size="sm">
                Nueva Reserva
              </Button>
            </Link>

            <Link href="/dashboard">
              <Button variant="secondary" size="sm">
                Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
