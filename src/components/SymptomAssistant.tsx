import React, { useState, useEffect } from 'react';
import {
  Compass,
  Phone,
  MapPin,
  Stethoscope,
  ShieldAlert,
  ArrowRight,
  Volume2,
  Square,
  CheckCircle2,
  FileText,
  BookHeart,
} from 'lucide-react';
import { symptomOrientationItems, SymptomOrientationItem } from '../data/hospitalData';

interface SymptomAssistantProps {
  onJumpToTriaje: () => void;
  onNavigateCaps: () => void;
  onNavigateServicios: () => void;
  onOpenEmergency: () => void;
  onOpenHomeGuide: (guideId: number) => void;
}

const getColorClasses = (key: SymptomOrientationItem['colorKey'], selected: boolean) => {
  switch (key) {
    case 'red':
      return selected
        ? 'bg-rose-700 text-white border-rose-800 shadow-md ring-4 ring-rose-200'
        : 'bg-rose-50 hover:bg-rose-100 text-rose-950 border-rose-300';
    case 'orange':
      return selected
        ? 'bg-orange-600 text-white border-orange-700 shadow-md ring-4 ring-orange-200'
        : 'bg-orange-50 hover:bg-orange-100 text-orange-950 border-orange-300';
    case 'amber':
      return selected
        ? 'bg-amber-600 text-white border-amber-700 shadow-md ring-4 ring-amber-200'
        : 'bg-amber-50 hover:bg-amber-100 text-amber-950 border-amber-300';
    case 'sky':
      return selected
        ? 'bg-sky-700 text-white border-sky-800 shadow-md ring-4 ring-sky-200'
        : 'bg-sky-50 hover:bg-sky-100 text-sky-950 border-sky-300';
    case 'emerald':
      return selected
        ? 'bg-emerald-700 text-white border-emerald-800 shadow-md ring-4 ring-emerald-200'
        : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-950 border-emerald-300';
    case 'teal':
    default:
      return selected
        ? 'bg-teal-800 text-white border-teal-900 shadow-md ring-4 ring-teal-200'
        : 'bg-teal-50 hover:bg-teal-100 text-teal-950 border-teal-300';
  }
};

export const SymptomAssistant: React.FC<SymptomAssistantProps> = ({
  onJumpToTriaje,
  onNavigateCaps,
  onNavigateServicios,
  onOpenEmergency,
  onOpenHomeGuide,
}) => {
  const [selectedId, setSelectedId] = useState<string>(symptomOrientationItems[0].id);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const selectedItem =
    symptomOrientationItems.find((item) => item.id === selectedId) || symptomOrientationItems[0];

  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    return () => {
      if (canSpeak) {
        window.speechSynthesis.cancel();
      }
    };
  }, [canSpeak]);

  const stopSpeech = () => {
    if (canSpeak) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const handleToggleSpeech = (item: SymptomOrientationItem) => {
    if (!canSpeak) return;
    if (isSpeaking) {
      stopSpeech();
      return;
    }

    window.speechSynthesis.cancel();
    const text = `${item.title}. Recomendación: ${item.destinationLabel}. Dónde ir: ${item.whereToGo}. Qué hacer ahora: ${item.whatToDoNow}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-AR';
    utterance.rate = 0.96;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleSelectOption = (id: string) => {
    stopSpeech();
    setSelectedId(id);
  };

  return (
    <section className="bg-white rounded-3xl border-2 border-teal-300 shadow-sm p-5 sm:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-teal-800">
            <Compass className="w-4 h-4 shrink-0" />
            <span>Asistente de Orientación Rápida · Hospital Dr. Mario V. Stivala</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
            ¿Dónde y cuándo consultar? Elegí lo que sentís o necesitás
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Tocá una opción grande para saber en segundos si debés ir urgente a la Guardia 24 hs, al Consultorio de Demanda Espontánea o a tu CAPS más cercano.
          </p>
        </div>

        <button
          type="button"
          onClick={onJumpToTriaje}
          className="px-4 py-3 min-h-[48px] rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer shrink-0 whitespace-nowrap"
        >
          <ShieldAlert className="w-4 h-4 text-rose-400" />
          <span>Ver cuadro de Triaje de Guardia</span>
        </button>
      </div>

      {/* Big Touch Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
        {symptomOrientationItems.map((item) => {
          const isSelected = selectedId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectOption(item.id)}
              aria-pressed={isSelected}
              className={`min-h-[84px] p-4 rounded-2xl border-2 text-left flex items-start gap-3.5 transition-all cursor-pointer ${getColorClasses(
                item.colorKey,
                isSelected
              )}`}
            >
              <span
                className="w-12 h-12 rounded-xl bg-white/90 border border-black/10 flex items-center justify-center text-2xl shrink-0 shadow-2xs"
                aria-hidden="true"
              >
                {item.emoji}
              </span>
              <div className="min-w-0 space-y-1">
                <h3 className="text-sm sm:text-base font-extrabold leading-snug">
                  {item.title}
                </h3>
                <p
                  className={`text-xs sm:text-sm leading-snug ${
                    isSelected ? 'text-white font-semibold' : 'text-slate-900 font-semibold'
                  }`}
                >
                  {item.shortHint}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Orientation Recommendation Output Card */}
      <div className="bg-slate-50 rounded-3xl border-2 border-slate-300 p-5 sm:p-7 space-y-5 animate-fadeIn">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1.5">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-teal-800 block">
              {selectedItem.triageBadge}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950 flex items-center gap-2.5">
              <span aria-hidden="true">{selectedItem.emoji}</span>
              <span>{selectedItem.destinationLabel}</span>
            </h3>
          </div>

          {canSpeak && (
            <button
              type="button"
              onClick={() => handleToggleSpeech(selectedItem)}
              className={`px-4 py-3 min-h-[48px] rounded-2xl border-2 text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer shrink-0 transition-colors ${
                isSpeaking
                  ? 'bg-rose-700 hover:bg-rose-800 text-white border-rose-800'
                  : 'bg-white hover:bg-teal-50 text-teal-950 border-teal-400'
              }`}
            >
              {isSpeaking ? (
                <>
                  <Square className="w-4 h-4 fill-current" />
                  <span>Detener audio</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-5 h-5 text-teal-700" />
                  <span>Escuchar orientación</span>
                </>
              )}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#054aab]">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>Dónde acercarte</span>
            </div>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              {selectedItem.whereToGo}
            </p>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Qué hacer ahora</span>
            </div>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              {selectedItem.whatToDoNow}
            </p>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800">
              <FileText className="w-4 h-4 shrink-0" />
              <span>Qué llevar</span>
            </div>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              {selectedItem.whatToBring}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {selectedItem.targetAction === 'emergencia' && (
            <>
              <a
                href="tel:107"
                className="px-5 py-3.5 min-h-[52px] rounded-2xl bg-rose-700 hover:bg-rose-800 text-white font-extrabold text-sm sm:text-base flex items-center gap-2 shadow-sm"
              >
                <Phone className="w-5 h-5" />
                <span>Llamar YA al 107 (Ambulancia)</span>
              </a>
              <button
                type="button"
                onClick={onOpenEmergency}
                className="px-5 py-3.5 min-h-[52px] rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm sm:text-base flex items-center gap-2 cursor-pointer"
              >
                <ShieldAlert className="w-5 h-5 text-rose-300" />
                <span>Ver teléfonos de Guardia 24 hs</span>
              </button>
            </>
          )}

          {selectedItem.targetAction === 'triaje' && (
            <button
              type="button"
              onClick={onJumpToTriaje}
              className="px-5 py-3.5 min-h-[52px] rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm sm:text-base flex items-center gap-2 cursor-pointer"
            >
              <ShieldAlert className="w-5 h-5" />
              <span>Ver prioridades de Guardia (Triaje)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {selectedItem.targetAction === 'caps' && (
            <button
              type="button"
              onClick={onNavigateCaps}
              className="px-5 py-3.5 min-h-[52px] rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm sm:text-base flex items-center gap-2 cursor-pointer"
            >
              <MapPin className="w-5 h-5" />
              <span>Buscar mi CAPS o Agente Sanitario</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {selectedItem.targetAction === 'servicios' && (
            <button
              type="button"
              onClick={onNavigateServicios}
              className="px-5 py-3.5 min-h-[52px] rounded-2xl bg-[#054aab] hover:bg-[#043b8a] text-white font-extrabold text-sm sm:text-base flex items-center gap-2 cursor-pointer"
            >
              <Stethoscope className="w-5 h-5" />
              <span>Ver horarios de Consultorios y Servicios</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {selectedItem.relatedHomeGuideId && (
            <button
              type="button"
              onClick={() => onOpenHomeGuide(selectedItem.relatedHomeGuideId!)}
              className="px-5 py-3.5 min-h-[52px] rounded-2xl bg-teal-100 hover:bg-teal-200 text-teal-950 border-2 border-teal-300 font-extrabold text-sm sm:text-base flex items-center gap-2 cursor-pointer"
            >
              <BookHeart className="w-5 h-5 text-teal-800" />
              <span>Abrir guía de cuidados en casa</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
