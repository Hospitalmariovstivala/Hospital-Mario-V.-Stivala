import React from 'react';
import { X, Phone, ShieldAlert, HeartHandshake } from 'lucide-react';
import { GuardiaTriageBoard } from './GuardiaTriageBoard';
import { criticalEmergencyLines } from '../data/hospitalData';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const getLineCardStyle = (tone: string) => {
    switch (tone) {
      case 'rose':
        return 'bg-rose-50 border-rose-300 text-rose-950';
      case 'indigo':
        return 'bg-indigo-50 border-indigo-300 text-indigo-950';
      case 'purple':
        return 'bg-purple-50 border-purple-300 text-purple-950';
      case 'amber':
      default:
        return 'bg-amber-50 border-amber-300 text-amber-950';
    }
  };

  const getButtonStyle = (tone: string) => {
    switch (tone) {
      case 'rose':
        return 'bg-rose-700 hover:bg-rose-800 text-white';
      case 'indigo':
        return 'bg-indigo-700 hover:bg-indigo-800 text-white';
      case 'purple':
        return 'bg-purple-700 hover:bg-purple-800 text-white';
      case 'amber':
      default:
        return 'bg-amber-700 hover:bg-amber-800 text-white';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-rose-200 overflow-hidden">
        {/* Header */}
        <div className="bg-rose-700 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-xl">
              <ShieldAlert className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold tracking-tight">
                Líneas Críticas y Guardia 24 hs
              </h3>
              <p className="text-xs sm:text-sm text-rose-100 mt-0.5">
                Atención inmediata, contención las 24 horas y priorización por gravedad
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label="Cerrar modal de emergencias"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* 4 Líneas Críticas 107 / 498-120 / 135 / 144 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {criticalEmergencyLines.map((line) => (
              <div
                key={line.id}
                className={`p-4 rounded-2xl border-2 flex flex-col justify-between gap-3 ${getLineCardStyle(
                  line.tone
                )}`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider opacity-85">
                      {line.label}
                    </span>
                    <HeartHandshake className="w-4 h-4 shrink-0 opacity-75" />
                  </div>
                  <p className="text-xl font-extrabold tracking-tight tabular-nums">
                    {line.number}
                  </p>
                  <p className="text-xs leading-relaxed opacity-90">{line.description}</p>
                </div>

                <a
                  href={line.telHref}
                  className={`px-4 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 shadow-xs ${getButtonStyle(
                    line.tone
                  )}`}
                >
                  <Phone className="w-4 h-4" />
                  <span>Llamar a {line.shortLabel}</span>
                </a>
              </div>
            ))}
          </div>

          {/* Ubicación física */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
            <div>
              <strong className="text-slate-900 block">
                Ingreso físico a Guardia Mayor y Shockroom:
              </strong>
              <span className="text-slate-700">
                Av. San Martín s/n, La Cocha · Portón Este (Ambulancias y Emergencias 24 hs).
              </span>
            </div>
            <span className="text-xs font-extrabold text-emerald-800 whitespace-nowrap">
              Atención 100% Gratuita
            </span>
          </div>

          {/* Triage oficial Ministerio de Salud Pública de Tucumán */}
          <GuardiaTriageBoard variant="compact" />

          {/* Requisitos */}
          <div className="p-4 bg-sky-50 border border-sky-200 rounded-2xl text-xs sm:text-sm text-sky-950 leading-relaxed">
            <strong className="block mb-1">Importante para la consulta:</strong>
            La atención de urgencias y emergencias se brinda a cualquier persona que lo requiera. No se deniega jamás la atención por falta de DNI u obra social.
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 min-h-[44px] bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            Entendido / Volver al Portal
          </button>
        </div>
      </div>
    </div>
  );
};
