import React from 'react';
import { Phone, ShieldAlert, HeartHandshake } from 'lucide-react';

interface EmergencyQuickBarProps {
  onOpenEmergency: () => void;
}

export const EmergencyQuickBar: React.FC<EmergencyQuickBarProps> = ({ onOpenEmergency }) => {
  return (
    <div
      role="region"
      aria-label="Líneas rápidas de emergencia y ayuda 24 horas"
      className="fixed bottom-0 inset-x-0 z-40 h-13 bg-slate-950/95 backdrop-blur-md border-t border-rose-500/40 shadow-2xl px-2 sm:px-4 flex items-center print:hidden"
    >
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-1.5 sm:gap-3">
        <div className="hidden lg:flex items-center gap-2 text-xs font-extrabold text-rose-200 whitespace-nowrap shrink-0">
          <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
          <span>Emergencias y Ayuda 24 hs:</span>
        </div>

        <div className="flex-1 flex items-center justify-between sm:justify-end gap-1.5 sm:gap-2.5 overflow-x-auto no-scrollbar">
          <a
            href="tel:107"
            className="px-2.5 sm:px-3.5 py-2 min-h-[40px] rounded-xl bg-rose-700 hover:bg-rose-600 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 shadow-xs"
            title="Llamar al 107 - Emergencias y Ambulancia"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" />
            <span>107</span>
            <span className="hidden sm:inline font-semibold text-rose-100">Ambulancia</span>
          </a>

          <a
            href="tel:135"
            className="px-2.5 sm:px-3.5 py-2 min-h-[40px] rounded-xl bg-indigo-700 hover:bg-indigo-600 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 shadow-xs"
            title="Llamar al 135 - Salud Mental y Prevención del Suicidio"
          >
            <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
            <span>135</span>
            <span className="hidden md:inline font-semibold text-indigo-100">Salud Mental</span>
          </a>

          <a
            href="tel:144"
            className="px-2.5 sm:px-3.5 py-2 min-h-[40px] rounded-xl bg-purple-700 hover:bg-purple-600 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 shadow-xs"
            title="Llamar al 144 - Violencia de Género"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" />
            <span>144</span>
            <span className="hidden md:inline font-semibold text-purple-100">Violencia</span>
          </a>

          <button
            type="button"
            onClick={onOpenEmergency}
            className="px-2.5 sm:px-4 py-2 min-h-[40px] rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 shadow-xs cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
            <span>Guardia 24hs</span>
          </button>
        </div>
      </div>
    </div>
  );
};
