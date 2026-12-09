import React from 'react';
import { X, Phone, MapPin, Mail, Clock, ShieldAlert, Building2, ExternalLink } from 'lucide-react';
import { hospitalGeneralInfo } from '../data/hospitalData';

interface ContactoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenEmergency: () => void;
}

export const ContactoModal: React.FC<ContactoModalProps> = ({
  isOpen,
  onClose,
  onOpenEmergency,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-sky-900 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-xl">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-tight">Canales de Contacto y Ubicación</h3>
              <p className="text-xs text-sky-100 mt-0.5">Hospital Dr. Mario V. Stivala · La Cocha, Tucumán</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Cerrar modal de contacto"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-slate-800 text-xs sm:text-sm">
          {/* Main location card */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-slate-950 text-sm">Dirección de la Sede Central</h4>
                <p className="text-xs text-slate-800 mt-0.5 leading-relaxed">
                  Av. San Martín y Belgrano s/n, La Cocha (CP 4162), Provincia de Tucumán, Argentina.
                </p>
                <p className="text-[11px] text-slate-700 mt-1">
                  Punto neurálgico en la cabecera departamental, a 200 metros de la plaza principal y terminal.
                </p>
              </div>
            </div>
          </div>

          {/* Directory of direct phones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl">
              <div className="flex items-center gap-2 text-rose-900 font-bold text-xs uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                <span>Guardia y Shockroom 24hs</span>
              </div>
              <p className="text-base font-extrabold text-rose-950 mt-1">{hospitalGeneralInfo.phoneEmergencies}</p>
              <p className="text-[11px] text-rose-700 mt-0.5">Atención médica ininterrumpida / Línea directa</p>
            </div>

            <div className="p-3.5 bg-sky-50 border border-sky-200 rounded-xl">
              <div className="flex items-center gap-2 text-sky-900 font-bold text-xs uppercase tracking-wider">
                <Phone className="w-4 h-4 text-sky-700" />
                <span>Mesa de Turnos Consultorios</span>
              </div>
              <p className="text-base font-extrabold text-sky-950 mt-1">{hospitalGeneralInfo.phoneAppointments}</p>
              <p className="text-[11px] text-sky-700 mt-0.5">Lunes a Viernes de 07:30 a 13:00 hs</p>
            </div>
          </div>

          {/* Other phones & mails */}
          <div className="space-y-2 text-xs">
            <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-950 block">Línea Provincial de Emergencias:</span>
                <span className="text-slate-800">Ambulancias SIPROSA</span>
              </div>
              <span className="text-base font-bold text-slate-950">107</span>
            </div>

            <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-950 block">Coordinación Pasantía Rural UNT:</span>
                <span className="text-slate-800">{hospitalGeneralInfo.emailPasantia}</span>
              </div>
              <a
                href={`mailto:${hospitalGeneralInfo.emailPasantia}`}
                className="text-xs font-semibold text-amber-800 hover:text-amber-950"
              >
                Enviar correo
              </a>
            </div>

            <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-950 block">Línea Gratuita de Salud Tucumán:</span>
                <span className="text-slate-800">Consultas ciudadanas y programas</span>
              </div>
              <span className="text-xs font-bold text-slate-950">0800-4444-999</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={() => {
              onClose();
              onOpenEmergency();
            }}
            className="text-xs font-bold text-rose-700 hover:text-rose-800 cursor-pointer flex items-center gap-1.5"
          >
            <ShieldAlert className="w-4 h-4 text-rose-600" />
            <span>Ver Protocolo de Guardia 24hs</span>
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-sky-900 hover:bg-sky-950 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
