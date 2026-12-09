import React, { useState } from 'react';
import { X, Heart, ShieldCheck, Gift, CheckCircle, Copy, Building, Users } from 'lucide-react';
import { hospitalGeneralInfo } from '../data/hospitalData';

interface DonarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DonarModal: React.FC<DonarModalProps> = ({ isOpen, onClose }) => {
  const [copiedAlias, setCopiedAlias] = useState(false);

  if (!isOpen) return null;

  const handleCopyAlias = () => {
    navigator.clipboard.writeText('COOPERADORA.HOSP.STIVALA');
    setCopiedAlias(true);
    setTimeout(() => setCopiedAlias(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-emerald-100 overflow-hidden">
        {/* Header */}
        <div className="bg-emerald-700 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-xl">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-tight">Cooperadora y Donaciones Solidarias</h3>
              <p className="text-xs text-emerald-100 mt-0.5">Hospital Dr. Mario V. Stivala · La Cocha, Tucumán</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Cerrar modal de donaciones"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-slate-800 text-xs sm:text-sm">
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-2">
            <h4 className="font-bold text-emerald-950 text-sm flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
              <span>Compromiso de Transparencia Comunitaria</span>
            </h4>
            <p className="text-xs text-emerald-900 leading-relaxed">
              La <strong>Asociación Cooperadora del Hospital Dr. Mario V. Stivala</strong> es una entidad sin fines de lucro integrada por vecinos, docentes y miembros de la comunidad de La Cocha. Todo aporte recibido se destina íntegramente a insumos de confort para salas de internación pediátrica, equipamiento para los CAPS rurales y asistencia a familias vulnerables de los parajes.
            </p>
          </div>

          {/* Formas de colaborar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Donación de insumos */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <Gift className="w-4 h-4 text-emerald-600" />
                <span>Donación de Insumos y Abrigo</span>
              </div>
              <p className="text-xs text-slate-800 leading-relaxed">
                Recibimos en la secretaría del hospital (Lunes a Viernes de 08:00 a 13:00 hs):
              </p>
              <ul className="space-y-1 text-xs text-slate-800">
                <li className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>Ropa de abrigo y mantas para recién nacidos</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>Pañales descartables infantiles y para adultos</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>Juguetes y libros didácticos para la sala de espera</span>
                </li>
              </ul>
            </div>

            {/* Aporte monetario oficial */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-slate-950 font-bold">
                <Building className="w-4 h-4 text-emerald-700" />
                <span>Cuenta Bancaria Oficial</span>
              </div>
              <p className="text-xs text-slate-800">
                Banco del Tucumán / Macro · Cuenta Corriente Especial
              </p>

              <div className="p-2.5 bg-white border border-slate-200 rounded-lg space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-700 font-medium">Alias Bancario:</span>
                  <button
                    onClick={handleCopyAlias}
                    className="flex items-center gap-1 font-mono font-bold text-emerald-800 hover:text-emerald-950 cursor-pointer"
                    title="Copiar alias"
                  >
                    <span>COOPERADORA.HOSP.STIVALA</span>
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
                {copiedAlias && (
                  <span className="text-[11px] text-emerald-800 font-semibold block text-right">
                    ¡Alias copiado al portapapeles!
                  </span>
                )}
                <div className="text-[11px] text-slate-700">
                  Titular: Asoc. Cooperadora Hosp. La Cocha
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-100 rounded-xl text-xs text-slate-800">
            <strong>¿Desea entregar una donación en persona?</strong> Acérquese a la Mesa de Entrada en Av. San Martín y Belgrano s/n, La Cocha, o comuníquese al <strong>(03865) 498-122</strong>.
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
