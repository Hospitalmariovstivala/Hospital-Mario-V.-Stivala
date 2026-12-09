import React from 'react';
import { X, MapPin, Clock, Phone, Stethoscope, AlertTriangle, CheckCircle, Heart, Share2, Printer, BookOpen, ShieldCheck, MessageCircle, UserCheck } from 'lucide-react';
import { CAPS, HospitalService, HealthGuide, Recipe, MedicalSpecialty, RuralInternshipProject } from '../data/hospitalData';
import { GuardiaTriageBoard } from './GuardiaTriageBoard';

interface ItemDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemData: any;
  type: 'caps' | 'service' | 'guide' | 'recipe' | 'specialty' | 'project' | null;
}

export const ItemDetailModal: React.FC<ItemDetailModalProps> = ({
  isOpen,
  onClose,
  itemData,
  type,
}) => {
  if (!isOpen || !itemData || !type) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-sky-900 px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-800 flex items-center justify-center text-white">
              {type === 'caps' && <MapPin className="w-4 h-4 text-sky-300" />}
              {type === 'service' && <Stethoscope className="w-4 h-4 text-sky-300" />}
              {type === 'guide' && <AlertTriangle className="w-4 h-4 text-amber-300" />}
              {type === 'recipe' && <Heart className="w-4 h-4 text-rose-300" />}
              {type === 'specialty' && <Stethoscope className="w-4 h-4 text-sky-300" />}
              {type === 'project' && <BookOpen className="w-4 h-4 text-sky-300" />}
            </div>
            <div>
              <span className="text-xs font-semibold text-sky-300 uppercase tracking-wider">
                {type === 'caps' && 'Centro de Salud (CAPS) Dependiente'}
                {type === 'service' && 'Servicio Asistencial del Hospital'}
                {type === 'guide' && 'Guía Práctica y Pautas de Alarma'}
                {type === 'recipe' && 'Receta Nutritiva Regional · Rico y Sano'}
                {type === 'specialty' && 'Especialidad y Consultorio Externo'}
                {type === 'project' && 'Proyecto Comunitario · Pasantía UNT'}
              </span>
              <h3 className="text-lg font-bold text-white tracking-tight">
                {itemData.name || itemData.title || itemData.specialty}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body content based on type */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto text-slate-800">
          {/* CAPS Detail */}
          {type === 'caps' && (
            <div className="space-y-4">
              {!itemData.isReferenceOnly && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                    <span className="text-slate-700 font-bold uppercase block">Ubicación</span>
                    <span className="text-sm font-extrabold text-slate-950 block mt-0.5">{itemData.locality}</span>
                    <span className="text-sky-800 font-semibold">{itemData.distance}</span>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                    <span className="text-slate-700 font-bold uppercase block">Horarios generales</span>
                    <span className="text-sm font-extrabold text-slate-950 block mt-0.5">{itemData.schedule}</span>
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1">Información institucional:</h4>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed text-justify">{itemData.description}</p>
              </div>

              {itemData.professionals && itemData.professionals.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#054aab] mb-2">Equipo médico y profesionales:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {itemData.professionals.map((prof: any, idx: number) => (
                      <div key={idx} className="p-2.5 bg-sky-50/70 rounded-xl border border-sky-100">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block">{prof.role}</span>
                        <span className="font-bold text-slate-900 block">{prof.name}</span>
                        {prof.schedule && <span className="text-slate-600 block mt-0.5">{prof.schedule}</span>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(!itemData.professionals || itemData.professionals.length === 0) && itemData.services?.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Servicios disponibles:</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {itemData.services.map((serv: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2 p-2 bg-slate-50 rounded-lg border border-slate-100">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="text-slate-700 font-medium">{serv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {itemData.agents && itemData.agents.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2 flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Agentes Sociosanitarios (ASS) y Contactos:</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    {itemData.agents.map((agent: any, idx: number) => {
                      const cleanDigits = String(agent.phone || '').replace(/\D/g, '');
                      return (
                        <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                          <div>
                            <span className="font-bold text-slate-900 block">{agent.name}</span>
                            <span className="text-slate-600 tabular-nums">Contacto: {agent.phone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <a
                              href={`https://wa.me/549${cleanDigits}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                            >
                              <MessageCircle className="w-3 h-3" />
                              <span>WhatsApp</span>
                            </a>
                            <a
                              href={`tel:+54${cleanDigits}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#054aab] hover:bg-[#043b8a] text-white font-semibold"
                            >
                              <Phone className="w-3 h-3" />
                              <span>Llamar</span>
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="p-3 bg-sky-50 border border-sky-200 rounded-xl text-xs text-sky-950">
                <span className="font-bold block mb-0.5">Referencia de atención:</span>
                <span className="text-justify block">{itemData.accessNotes}</span>
              </div>
            </div>
          )}

          {/* Hospital Service Detail */}
          {type === 'service' && (
            <div className="space-y-4">
              <p className="text-sm text-slate-700 leading-relaxed">{itemData.description}</p>

              {/* Professionals */}
              {itemData.professionals && itemData.professionals.length > 0 && (
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700 block">
                    Profesional(es) a cargo:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {itemData.professionals.map((prof: string, idx: number) => (
                      <span
                        key={idx}
                        className="bg-white border border-slate-300 text-slate-950 font-bold text-xs px-2.5 py-1 rounded-lg shadow-2xs"
                      >
                        {prof}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-slate-700 font-bold uppercase block">Horario de Atención</span>
                  <span className="text-sm font-extrabold text-slate-950 block mt-0.5">{itemData.hours || itemData.schedule}</span>
                  {itemData.days && <span className="text-slate-800 font-semibold block text-xs mt-0.5">{itemData.days}</span>}
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-slate-700 font-bold uppercase block">Ubicación en el Edificio</span>
                  <span className="text-sm font-extrabold text-slate-950 block mt-0.5">{itemData.location}</span>
                </div>
              </div>

              {/* Turn instructions */}
              {itemData.turnInstructions && (
                <div className="p-3 bg-sky-50 border border-sky-200 rounded-xl text-xs text-sky-950">
                  <span className="font-bold block mb-0.5">Modalidad de Turnos:</span>
                  <span>{itemData.turnInstructions}</span>
                </div>
              )}

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Prestaciones incluidas:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {itemData.features?.map((feat: string, idx: number) => (
                    <div key={idx} className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg">
                      <CheckCircle className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      <span className="text-slate-700">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                <h4 className="text-xs font-bold text-slate-800 mb-1">Requisitos para la atención:</h4>
                <ul className="list-disc pl-4 text-xs text-slate-600 space-y-1">
                  {itemData.requirements?.map((req: string, idx: number) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>

              {itemData.id === 'serv-guardia' && (
                <div className="pt-2">
                  <GuardiaTriageBoard variant="compact" />
                </div>
              )}

              {/* Institutional Message in Modal */}
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 font-medium text-center">
                Para turnos o consultas acérquese a mesa de entrada. Gracias por confiar en nuestro equipo.
              </div>
            </div>
          )}

          {/* Health Guide Detail */}
          {type === 'guide' && (
            <div className="space-y-4">
              <p className="text-sm text-slate-700 leading-relaxed">{itemData.summary}</p>

              {/* Alarm Signs */}
              <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl">
                <h4 className="text-xs font-bold text-rose-900 uppercase tracking-wide flex items-center gap-1.5 mb-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>Signos de Alerta para concurrir inmediatamente a la guardia:</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-rose-950">
                  {itemData.alarmSigns?.map((sign: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-600 mt-1.5 shrink-0" />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What to do & What NOT to do */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <span className="font-bold text-emerald-900 block mb-2">Qué SÍ debe hacer:</span>
                  <ul className="space-y-1.5 text-emerald-950">
                    {itemData.whatToDo?.map((item: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 bg-slate-100 border border-slate-200 rounded-xl">
                  <span className="font-bold text-rose-900 block mb-2">Qué NO debe hacer:</span>
                  <ul className="space-y-1.5 text-slate-700">
                    {itemData.whatNotToDo?.map((item: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-rose-600 font-bold shrink-0">✕</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Recipe Detail */}
          {type === 'recipe' && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span>Tiempo: <strong className="text-slate-900">{itemData.prepTime}</strong></span>
                <span>·</span>
                <span>Rinde: <strong className="text-slate-900">{itemData.servings}</strong></span>
                <span>·</span>
                <span>Costo: <strong className="text-emerald-700">{itemData.costEstimate}</strong></span>
              </div>

              <div className="p-3.5 bg-emerald-50/70 border border-emerald-100 rounded-xl text-xs text-emerald-950">
                <span className="font-bold text-emerald-900 block mb-1">Beneficios para la salud de la familia:</span>
                <span className="text-justify block">{itemData.healthBenefits}</span>
              </div>

              {itemData.nutritionTip && (
                <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-950">
                  <span className="font-bold text-amber-900 block mb-1">Tip nutricional del equipo de salud:</span>
                  <span className="text-justify block">{itemData.nutritionTip}</span>
                </div>
              )}

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Ingredientes accesibles:</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
                  {itemData.ingredients?.map((ing: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-sky-700 font-bold">•</span>
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Preparación paso a paso:</h4>
                <ol className="space-y-2 text-xs text-slate-700 list-decimal pl-4">
                  {itemData.instructions?.map((step: string, idx: number) => (
                    <li key={idx} className="leading-relaxed">{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {/* Medical Specialty Detail */}
          {type === 'specialty' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-slate-700 font-bold uppercase block">Profesional a Cargo</span>
                  <span className="text-sm font-extrabold text-slate-950 block mt-0.5">{itemData.doctor}</span>
                  <span className="text-slate-700 font-medium">{itemData.matricula}</span>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-slate-700 font-bold uppercase block">Días y Horarios</span>
                  <span className="text-sm font-extrabold text-slate-950 block mt-0.5">{itemData.days}</span>
                  <span className="text-[#054aab] font-bold">{itemData.hours}</span>
                </div>
              </div>

              <div className="p-3.5 bg-sky-50 border border-sky-200 rounded-xl text-xs text-sky-950">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-sky-950">Modalidad de Turno:</span>
                  <span className="px-2 py-0.5 bg-sky-200 text-sky-950 rounded font-bold text-[11px]">{itemData.turnMode}</span>
                </div>
                <p>Ubicación: <strong>{itemData.room}</strong></p>
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">Qué llevar a la consulta:</h4>
                <ul className="space-y-1.5 text-xs text-slate-800 font-medium">
                  {itemData.requirements?.map((req: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* UNT Project Detail */}
          {type === 'project' && (
            <div className="space-y-4">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs flex items-center justify-between">
                <span>Lugar: <strong className="text-slate-900">{itemData.location}</strong></span>
                <span>Período: <strong className="text-sky-800">{itemData.year}</strong></span>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">{itemData.summary}</p>

              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-950">
                <span className="font-bold text-emerald-900 block mb-1">Impacto Comunitario Comprobado:</span>
                <span>{itemData.impact}</span>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Actividades de campo realizadas:</h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {itemData.activities?.map((act: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2 p-2 bg-slate-50 rounded-lg">
                      <CheckCircle className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            title="Imprimir información para llevar"
          >
            <Printer className="w-4 h-4 text-slate-500" />
            <span>Imprimir / Guardar</span>
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-sky-800 hover:bg-sky-900 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
