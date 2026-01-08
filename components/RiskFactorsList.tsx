import { RiskFactor } from '@/types';
import { AlertCircle, TrendingDown, TrendingUp } from 'lucide-react';

interface RiskFactorsListProps {
  factors: RiskFactor[];
}

export default function RiskFactorsList({ factors }: RiskFactorsListProps) {
  if (factors.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-sm text-gray-900 dark:text-white">Factores de riesgo</h3>
      
      <div className="space-y-2">
        {factors.map((factor, index) => (
          <div
            key={index}
            className="flex items-start gap-3 p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
          >
            <div className="mt-0.5">
              {factor.impact > 0 ? (
                <TrendingUp className="w-4 h-4 text-risk-high dark:text-red-400" aria-hidden="true" />
              ) : factor.impact < 0 ? (
                <TrendingDown className="w-4 h-4 text-risk-low dark:text-emerald-400" aria-hidden="true" />
              ) : (
                <AlertCircle className="w-4 h-4 text-gray-400" aria-hidden="true" />
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="font-medium text-gray-900 dark:text-white">{factor.name}</div>
              <div className="text-gray-700 dark:text-gray-300 text-xs mt-0.5">
                {factor.description}
              </div>
            </div>
            
            <div
              className={`
                font-semibold text-xs whitespace-nowrap
                ${factor.impact > 0 ? 'text-risk-high dark:text-red-400' : 'text-risk-low dark:text-emerald-400'}
              `}
            >
              {factor.impact > 0 ? '+' : ''}{factor.impact}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
