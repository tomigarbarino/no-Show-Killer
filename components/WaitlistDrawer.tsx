import { WaitlistEntry, Customer, Service } from '@/types';
import { X, Clock, User } from 'lucide-react';
import { formatDate, focusRing } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

interface WaitlistDrawerProps {
  entries: WaitlistEntry[];
  customers: Customer[];
  services: Service[];
  onClose: () => void;
  onNotify?: (entryId: string) => void;
}

export default function WaitlistDrawer({
  entries,
  customers,
  services,
  onClose,
  onNotify,
}: WaitlistDrawerProps) {
  const getCustomer = (id: string) => customers.find(c => c.id === id);
  const getService = (id: string) => services.find(s => s.id === id);

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-title"
    >
      <div
        className="absolute right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-900 shadow-elevated"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 id="waitlist-title" className="text-xl font-semibold text-gray-900 dark:text-white">Lista de espera</h2>
            <button
              onClick={onClose}
              className={`p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg motion-safe:transition-colors ${focusRing}`}
              aria-label="Cerrar lista de espera"
            >
              <X className="w-5 h-5 text-gray-700 dark:text-gray-300" aria-hidden="true" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {entries.length === 0 ? (
              <div className="text-center text-gray-600 dark:text-gray-400 py-12">
                No hay clientes en lista de espera
              </div>
            ) : (
              <div className="space-y-4">
                {entries.map(entry => {
                  const customer = getCustomer(entry.customerId);
                  const service = getService(entry.serviceId);

                  return (
                    <div
                      key={entry.id}
                      className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-primary-300 dark:hover:border-primary-700 motion-safe:transition-colors bg-white dark:bg-gray-800"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-gray-400" aria-hidden="true" />
                          <span className="font-medium text-gray-900 dark:text-white">
                            {customer?.name || 'Cliente desconocido'}
                          </span>
                        </div>
                        <div className="flex items-center gap-1" role="img" aria-label={`Prioridad ${entry.priority} de 5`}>
                          {Array.from({ length: 5 }).map((_, i) => (
                            <div
                              key={i}
                              className={`w-2 h-2 rounded-full ${
                                i < entry.priority ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'
                              }`}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1 text-sm text-gray-700 dark:text-gray-300 mb-3">
                        <div>Servicio: {service?.name || 'N/A'}</div>
                        {entry.preferredDate && (
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" aria-hidden="true" />
                            {formatDate(entry.preferredDate)}
                            {entry.preferredTime && ` a las ${entry.preferredTime}`}
                          </div>
                        )}
                        <div>Personas: {entry.partySize}</div>
                      </div>

                      {onNotify && !entry.notifiedAt && (
                        <Button
                          onClick={() => onNotify(entry.id)}
                          variant="primary"
                          size="sm"
                          className="w-full"
                        >
                          Notificar disponibilidad
                        </Button>
                      )}

                      {entry.notifiedAt && (
                        <div className="text-xs text-gray-600 dark:text-gray-400">
                          Notificado: {new Date(entry.notifiedAt).toLocaleString('es-ES')}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
