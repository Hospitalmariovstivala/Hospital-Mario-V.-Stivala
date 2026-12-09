import React, { useState, useEffect } from 'react';
import {
  Printer,
  Download,
  ExternalLink,
  CheckCircle2,
  Volume2,
  Square,
  FileDown,
} from 'lucide-react';
import { printableVisualCards, PrintableVisualCard } from '../data/hospitalData';

const getCardTheme = (colorKey: PrintableVisualCard['colorKey']) => {
  switch (colorKey) {
    case 'emerald':
      return {
        border: 'border-emerald-300',
        headerBg: 'bg-emerald-800 text-white',
        noteBg: 'bg-emerald-50 border-emerald-200 text-emerald-950',
        check: 'text-emerald-700',
      };
    case 'rose':
      return {
        border: 'border-rose-300',
        headerBg: 'bg-rose-700 text-white',
        noteBg: 'bg-rose-50 border-rose-200 text-rose-950',
        check: 'text-rose-700',
      };
    case 'amber':
      return {
        border: 'border-amber-300',
        headerBg: 'bg-amber-700 text-white',
        noteBg: 'bg-amber-50 border-amber-200 text-amber-950',
        check: 'text-amber-700',
      };
    case 'sky':
    default:
      return {
        border: 'border-sky-300',
        headerBg: 'bg-[#054aab] text-white',
        noteBg: 'bg-sky-50 border-sky-200 text-sky-950',
        check: 'text-sky-700',
      };
  }
};

export const DownloadableVisualCards: React.FC = () => {
  const [speakingCardId, setSpeakingCardId] = useState<string | null>(null);
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    return () => {
      if (canSpeak) {
        window.speechSynthesis.cancel();
      }
    };
  }, [canSpeak]);

  const handleSpeakCard = (card: PrintableVisualCard) => {
    if (!canSpeak) return;
    if (speakingCardId === card.id) {
      window.speechSynthesis.cancel();
      setSpeakingCardId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const speechText = `${card.title}. ${card.subtitle}. Puntos principales: ${card.keyPoints.join(
      '. '
    )}. Importante: ${card.importantNote}`;
    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = 'es-AR';
    utterance.rate = 0.96;
    utterance.onend = () => setSpeakingCardId(null);
    utterance.onerror = () => setSpeakingCardId(null);
    setSpeakingCardId(card.id);
    window.speechSynthesis.speak(utterance);
  };

  const handleDownloadTxt = (card: PrintableVisualCard) => {
    const content = [
      'HOSPITAL DR. MARIO V. STIVALA - LA COCHA, TUCUMÁN (SIPROSA)',
      '====================================================================',
      `${card.title.toUpperCase()}`,
      `${card.category}`,
      '',
      card.subtitle,
      '',
      'PAUTAS Y RECORDATORIOS:',
      ...card.keyPoints.map((pt, i) => `  ${i + 1}. ${pt}`),
      '',
      `IMPORTANTE: ${card.importantNote}`,
      ...(card.externalDriveUrl ? [`ENLACE OFICIAL: ${card.externalDriveUrl}`] : []),
      '',
      'Dirección: Av. San Martín s/n, La Cocha · Guardia 24 hs: (03865) 498-120 · Emergencias: 107',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${card.id}-hospital-stivala.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrintPage = () => {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Banner Introductorio */}
      <div className="bg-white rounded-3xl border-2 border-indigo-200 p-6 sm:p-8 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2 max-w-3xl">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-indigo-800 block">
            Material Visual para Familias, Escuelas y CAPS Rurales
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
            Tarjetas Visuales Descargables e Imprimibles
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Guardá estas fichas claras en tu celular, escuchalas en audio o imprimilas desde la computadora para pegar en la heladera, la escuela o el CAPS de tu paraje.
          </p>
        </div>

        <button
          type="button"
          onClick={handlePrintPage}
          className="px-5 py-3.5 min-h-[52px] rounded-2xl bg-indigo-800 hover:bg-indigo-900 text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer shrink-0 shadow-sm print:hidden"
        >
          <Printer className="w-5 h-5" />
          <span>Imprimir tarjetas visibles</span>
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {printableVisualCards.map((card) => {
          const theme = getCardTheme(card.colorKey);
          const isSpeaking = speakingCardId === card.id;

          return (
            <article
              key={card.id}
              className={`bg-white rounded-3xl border-2 ${theme.border} shadow-sm overflow-hidden flex flex-col justify-between break-inside-avoid`}
            >
              <div>
                {/* Header */}
                <div className={`${theme.headerBg} p-5 sm:p-6 space-y-1.5`}>
                  <span className="text-xs font-extrabold uppercase tracking-wider opacity-90 block">
                    {card.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm opacity-95 leading-snug pt-0.5">
                    {card.subtitle}
                  </p>
                </div>

                {/* Key Points */}
                <div className="p-5 sm:p-6 space-y-4">
                  <ul className="space-y-3 text-sm sm:text-base text-slate-900 leading-relaxed">
                    {card.keyPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${theme.check}`} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className={`p-4 rounded-2xl border text-sm font-bold leading-relaxed ${theme.noteBg}`}>
                    {card.importantNote}
                  </div>
                </div>
              </div>

              {/* Actions Bar */}
              <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center gap-2.5 print:hidden">
                <button
                  type="button"
                  onClick={() => handleDownloadTxt(card)}
                  className="px-4 py-2.5 min-h-[44px] rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-extrabold flex items-center gap-2 cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Guardar en celular (.txt)</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrintPage}
                  className="px-4 py-2.5 min-h-[44px] rounded-xl bg-white hover:bg-slate-100 text-slate-900 border-2 border-slate-300 text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Imprimir</span>
                </button>

                {canSpeak && (
                  <button
                    type="button"
                    onClick={() => handleSpeakCard(card)}
                    className={`px-3.5 py-2.5 min-h-[44px] rounded-xl border-2 text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer ${
                      isSpeaking
                        ? 'bg-rose-700 text-white border-rose-800'
                        : 'bg-white hover:bg-slate-100 text-slate-900 border-slate-300'
                    }`}
                  >
                    {isSpeaking ? (
                      <>
                        <Square className="w-4 h-4 fill-current" />
                        <span>Detener</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4" />
                        <span>Escuchar</span>
                      </>
                    )}
                  </button>
                )}

                {card.externalDriveUrl && (
                  <a
                    href={card.externalDriveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 min-h-[44px] rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    <span>{card.externalDriveLabel || 'Abrir archivo oficial'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
