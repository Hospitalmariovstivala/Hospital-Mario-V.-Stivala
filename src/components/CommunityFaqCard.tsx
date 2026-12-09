import React from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';

export type FaqColorTheme = 'sky' | 'emerald' | 'indigo' | 'amber' | 'rose' | 'teal';

interface ThemeStyles {
  cardClosed: string;
  cardOpen: string;
  headerClosed: string;
  headerOpen: string;
  iconClosed: string;
  iconOpen: string;
  kickerClosed: string;
  kickerOpen: string;
  titleClosed: string;
  titleOpen: string;
  actionClosed: string;
  actionOpen: string;
  hintBox: string;
  closeBtn: string;
}

const THEME_STYLES: Record<FaqColorTheme, ThemeStyles> = {
  sky: {
    cardClosed: 'bg-sky-50 hover:bg-sky-100/90 border-sky-300 hover:border-sky-500 shadow-xs',
    cardOpen: 'bg-white border-sky-700 shadow-lg ring-2 ring-sky-500/20',
    headerClosed: '',
    headerOpen: 'bg-sky-800 text-white',
    iconClosed: 'bg-sky-700 text-white shadow-xs',
    iconOpen: 'bg-white/20 text-white border border-white/25',
    kickerClosed: 'text-sky-900',
    kickerOpen: 'text-sky-100',
    titleClosed: 'text-slate-950',
    titleOpen: 'text-white',
    actionClosed: 'bg-white text-sky-900 border-sky-300 group-hover:bg-sky-700 group-hover:text-white group-hover:border-sky-700',
    actionOpen: 'bg-sky-950/40 text-white border-white/30',
    hintBox: 'bg-sky-50 border-sky-200 text-sky-950',
    closeBtn: 'bg-sky-100 hover:bg-sky-200 text-sky-950 border-sky-300',
  },
  emerald: {
    cardClosed: 'bg-emerald-50 hover:bg-emerald-100/90 border-emerald-300 hover:border-emerald-500 shadow-xs',
    cardOpen: 'bg-white border-emerald-700 shadow-lg ring-2 ring-emerald-500/20',
    headerClosed: '',
    headerOpen: 'bg-emerald-800 text-white',
    iconClosed: 'bg-emerald-700 text-white shadow-xs',
    iconOpen: 'bg-white/20 text-white border border-white/25',
    kickerClosed: 'text-emerald-950',
    kickerOpen: 'text-emerald-100',
    titleClosed: 'text-slate-950',
    titleOpen: 'text-white',
    actionClosed: 'bg-white text-emerald-900 border-emerald-300 group-hover:bg-emerald-700 group-hover:text-white group-hover:border-emerald-700',
    actionOpen: 'bg-emerald-950/40 text-white border-white/30',
    hintBox: 'bg-emerald-50 border-emerald-200 text-emerald-950',
    closeBtn: 'bg-emerald-100 hover:bg-emerald-200 text-emerald-950 border-emerald-300',
  },
  indigo: {
    cardClosed: 'bg-indigo-50 hover:bg-indigo-100/90 border-indigo-300 hover:border-indigo-500 shadow-xs',
    cardOpen: 'bg-white border-indigo-700 shadow-lg ring-2 ring-indigo-500/20',
    headerClosed: '',
    headerOpen: 'bg-indigo-800 text-white',
    iconClosed: 'bg-indigo-700 text-white shadow-xs',
    iconOpen: 'bg-white/20 text-white border border-white/25',
    kickerClosed: 'text-indigo-950',
    kickerOpen: 'text-indigo-100',
    titleClosed: 'text-slate-950',
    titleOpen: 'text-white',
    actionClosed: 'bg-white text-indigo-900 border-indigo-300 group-hover:bg-indigo-700 group-hover:text-white group-hover:border-indigo-700',
    actionOpen: 'bg-indigo-950/40 text-white border-white/30',
    hintBox: 'bg-indigo-50 border-indigo-200 text-indigo-950',
    closeBtn: 'bg-indigo-100 hover:bg-indigo-200 text-indigo-950 border-indigo-300',
  },
  amber: {
    cardClosed: 'bg-amber-50 hover:bg-amber-100/90 border-amber-300 hover:border-amber-500 shadow-xs',
    cardOpen: 'bg-white border-amber-700 shadow-lg ring-2 ring-amber-500/20',
    headerClosed: '',
    headerOpen: 'bg-amber-800 text-white',
    iconClosed: 'bg-amber-700 text-white shadow-xs',
    iconOpen: 'bg-white/20 text-white border border-white/25',
    kickerClosed: 'text-amber-950',
    kickerOpen: 'text-amber-100',
    titleClosed: 'text-slate-950',
    titleOpen: 'text-white',
    actionClosed: 'bg-white text-amber-950 border-amber-300 group-hover:bg-amber-700 group-hover:text-white group-hover:border-amber-700',
    actionOpen: 'bg-amber-950/40 text-white border-white/30',
    hintBox: 'bg-amber-50 border-amber-200 text-amber-950',
    closeBtn: 'bg-amber-100 hover:bg-amber-200 text-amber-950 border-amber-300',
  },
  rose: {
    cardClosed: 'bg-rose-50 hover:bg-rose-100/90 border-rose-300 hover:border-rose-500 shadow-xs',
    cardOpen: 'bg-white border-rose-700 shadow-lg ring-2 ring-rose-500/20',
    headerClosed: '',
    headerOpen: 'bg-rose-800 text-white',
    iconClosed: 'bg-rose-700 text-white shadow-xs',
    iconOpen: 'bg-white/20 text-white border border-white/25',
    kickerClosed: 'text-rose-950',
    kickerOpen: 'text-rose-100',
    titleClosed: 'text-slate-950',
    titleOpen: 'text-white',
    actionClosed: 'bg-white text-rose-950 border-rose-300 group-hover:bg-rose-700 group-hover:text-white group-hover:border-rose-700',
    actionOpen: 'bg-rose-950/40 text-white border-white/30',
    hintBox: 'bg-rose-50 border-rose-200 text-rose-950',
    closeBtn: 'bg-rose-100 hover:bg-rose-200 text-rose-950 border-rose-300',
  },
  teal: {
    cardClosed: 'bg-teal-50 hover:bg-teal-100/90 border-teal-300 hover:border-teal-500 shadow-xs',
    cardOpen: 'bg-white border-teal-700 shadow-lg ring-2 ring-teal-500/20',
    headerClosed: '',
    headerOpen: 'bg-teal-800 text-white',
    iconClosed: 'bg-teal-700 text-white shadow-xs',
    iconOpen: 'bg-white/20 text-white border border-white/25',
    kickerClosed: 'text-teal-950',
    kickerOpen: 'text-teal-100',
    titleClosed: 'text-slate-950',
    titleOpen: 'text-white',
    actionClosed: 'bg-white text-teal-950 border-teal-300 group-hover:bg-teal-700 group-hover:text-white group-hover:border-teal-700',
    actionOpen: 'bg-teal-950/40 text-white border-white/30',
    hintBox: 'bg-teal-50 border-teal-200 text-teal-950',
    closeBtn: 'bg-teal-100 hover:bg-teal-200 text-teal-950 border-teal-300',
  },
};

interface CommunityFaqCardProps {
  numberLabel?: string;
  category: string;
  question: string;
  answer: string;
  isHighlighted?: boolean;
  highlightLabel?: string;
  practicalHint?: string;
  theme: FaqColorTheme;
  icon: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}

export const CommunityFaqCard: React.FC<CommunityFaqCardProps> = ({
  numberLabel,
  category,
  question,
  answer,
  isHighlighted,
  highlightLabel = 'Muy consultada',
  practicalHint,
  theme,
  icon,
  isOpen,
  onToggle,
}) => {
  const s = THEME_STYLES[theme];

  return (
    <div
      className={`group rounded-2xl border-2 transition-all duration-200 overflow-hidden flex flex-col ${
        isOpen ? s.cardOpen : s.cardClosed
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`w-full min-h-[84px] text-left p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 cursor-pointer focus:outline-hidden focus-visible:ring-4 focus-visible:ring-sky-500/40 transition-colors ${
          isOpen ? s.headerOpen : s.headerClosed
        }`}
      >
        {/* Big clear icon tile */}
        <div
          className={`shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center transition-colors ${
            isOpen ? s.iconOpen : s.iconClosed
          }`}
        >
          {icon}
        </div>

        {/* Question text & clean metadata */}
        <div className="flex-1 min-w-0 space-y-1">
          <div
            className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm font-bold ${
              isOpen ? s.kickerOpen : s.kickerClosed
            }`}
          >
            {numberLabel && <span className="tabular-nums opacity-85">#{numberLabel}</span>}
            {numberLabel && <span aria-hidden="true">·</span>}
            <span>{category}</span>
            {isHighlighted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="underline decoration-2 underline-offset-2">{highlightLabel}</span>
              </>
            )}
          </div>

          <h3
            className={`text-base sm:text-lg font-extrabold leading-snug tracking-tight ${
              isOpen ? s.titleOpen : s.titleClosed
            }`}
          >
            {question}
          </h3>
        </div>

        {/* Large tactile open/close affordance */}
        <div
          className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-xl border text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap ${
            isOpen ? s.actionOpen : s.actionClosed
          }`}
        >
          <span className="hidden sm:inline">{isOpen ? 'Cerrar' : 'Ver respuesta'}</span>
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>

      {/* Expanded answer body: large, warm, high-contrast, left-aligned */}
      {isOpen && (
        <div className="p-5 sm:p-6 bg-white space-y-4 animate-fadeIn">
          <p className="text-base sm:text-[17px] text-slate-900 leading-relaxed font-medium text-left">
            {answer}
          </p>

          {practicalHint && (
            <div
              className={`p-3.5 sm:p-4 rounded-xl border flex items-start gap-2.5 text-sm sm:text-base font-semibold leading-snug ${s.hintBox}`}
            >
              <Info className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{practicalHint}</span>
            </div>
          )}

          <div className="pt-1 flex justify-end">
            <button
              type="button"
              onClick={onToggle}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border text-sm font-bold transition-colors cursor-pointer ${s.closeBtn}`}
            >
              <ChevronUp className="w-4 h-4" />
              <span>Cerrar esta respuesta</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
