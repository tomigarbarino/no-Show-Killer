'use client';

import { RiskLevel } from '@/types';
import { cn } from '@/lib/utils';
import { Tooltip } from '@/components/ui/Tooltip';
import { AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';

interface RiskMeterProps {
  score: number;
  level: RiskLevel;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  showTooltip?: boolean;
}

export default function RiskMeter({ 
  score, 
  level, 
  showLabel = true,
  size = 'md',
  showTooltip = true,
}: RiskMeterProps) {
  const config = {
    low: {
      color: 'from-risk-low to-risk-low/50',
      textColor: 'text-risk-low',
      bgColor: 'bg-risk-low/10',
      icon: CheckCircle,
      label: 'Bajo Riesgo',
      recommendation: 'Confirmación estándar por email. Recordatorio 24h antes.',
    },
    medium: {
      color: 'from-risk-medium to-risk-medium/50',
      textColor: 'text-risk-medium',
      bgColor: 'bg-risk-medium/10',
      icon: AlertCircle,
      label: 'Riesgo Medio',
      recommendation: 'Solicitar confirmación activa. Enviar recordatorios 24h y 2h antes.',
    },
    high: {
      color: 'from-risk-high to-risk-high/50',
      textColor: 'text-risk-high',
      bgColor: 'bg-risk-high/10',
      icon: AlertTriangle,
      label: 'Alto Riesgo',
      recommendation: 'Confirmación inmediata requerida. Considerar depósito. Recordatorios 24h, 2h y 30min antes.',
    },
  };

  const { color, textColor, bgColor, icon: Icon, label, recommendation } = config[level];

  const sizes = {
    sm: {
      bar: 'h-2',
      text: 'text-sm',
      icon: 'w-4 h-4',
    },
    md: {
      bar: 'h-3',
      text: 'text-base',
      icon: 'w-5 h-5',
    },
    lg: {
      bar: 'h-4',
      text: 'text-lg',
      icon: 'w-6 h-6',
    },
  };

  const content = (
    <div className="space-y-3">
      {showLabel && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon className={cn(sizes[size].icon, textColor)} aria-hidden="true" />
            <span className={cn('font-bold', textColor, sizes[size].text)}>
              {label}
            </span>
          </div>
          <span className={cn('font-semibold text-zinc-400', sizes[size].text)}>
            {score}/100
          </span>
        </div>
      )}
      
      <div 
        className={cn(
          'w-full bg-zinc-800 rounded-full overflow-hidden',
          size === 'lg' && 'shadow-inner'
        )}
        role="progressbar" 
        aria-valuenow={score} 
        aria-valuemin={0} 
        aria-valuemax={100} 
        aria-label={`Nivel de riesgo: ${label}`}
      >
        <div
          className={cn(
            'rounded-full motion-safe:transition-all duration-500',
            `bg-gradient-to-r ${color}`,
            sizes[size].bar,
            level === 'high' && 'shadow-glow-amber'
          )}
          style={{ width: `${score}%` }}
        />
      </div>

      {size === 'lg' && (
        <div className={cn('p-3 rounded-lg', bgColor)}>
          <p className={cn('text-sm', textColor, 'font-medium')}>
            {recommendation}
          </p>
        </div>
      )}
    </div>
  );

  if (showTooltip && size !== 'lg') {
    return (
      <Tooltip content={recommendation} side="top">
        {content}
      </Tooltip>
    );
  }

  return content;
}

