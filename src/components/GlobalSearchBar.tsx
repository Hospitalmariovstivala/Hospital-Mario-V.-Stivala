import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Search,
  X,
  ChevronRight,
  GraduationCap,
  HeartPulse,
  Building2,
} from 'lucide-react';
import { allSearchableItems, SearchResultItem, PortalSectionId } from '../data/hospitalData';

interface GlobalSearchBarProps {
  onSelectResult: (
    section: PortalSectionId,
    subtab: string,
    itemId?: string
  ) => void;
  isOpenModal?: boolean;
  onCloseModal?: () => void;
  autoFocus?: boolean;
  showSuggestions?: boolean;
}

const normalizeSearch = (str: string) =>
  str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const SEARCH_SUGGESTIONS = [
  { label: 'Guardia y Triaje', query: 'triaje' },
  { label: 'CAPS Rurales', query: 'caps' },
  { label: 'Agentes Sociosanitarios', query: 'agente' },
  { label: 'Cuidados en Casa', query: 'fiebre' },
  { label: 'Vacunación', query: 'vacunacion' },
  { label: 'Salud Sexual', query: 'salud sexual' },
  { label: 'Pasantía UNT', query: 'pasantia' },
];

export const GlobalSearchBar: React.FC<GlobalSearchBarProps> = ({
  onSelectResult,
  isOpenModal,
  onCloseModal,
  autoFocus = false,
  showSuggestions = false,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus, isOpenModal]);

  const matchingAllCount = useMemo(() => {
    const term = normalizeSearch(searchTerm.trim());
    if (!term) return 0;
    return allSearchableItems.filter((item) => {
      const titleMatch = normalizeSearch(item.title).includes(term);
      const snippetMatch = normalizeSearch(item.snippet).includes(term);
      const tagsMatch = item.tags.some((t) => normalizeSearch(t).includes(term));
      return titleMatch || snippetMatch || tagsMatch;
    }).length;
  }, [searchTerm]);

  const results = useMemo(() => {
    const term = normalizeSearch(searchTerm.trim());
    if (!term) return [];

    return allSearchableItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 'todos' || item.section === selectedCategory;

      if (!matchesCategory) return false;

      const titleMatch = normalizeSearch(item.title).includes(term);
      const snippetMatch = normalizeSearch(item.snippet).includes(term);
      const tagsMatch = item.tags.some((t) => normalizeSearch(t).includes(term));

      return titleMatch || snippetMatch || tagsMatch;
    });
  }, [searchTerm, selectedCategory]);

  const handleSelect = (item: SearchResultItem) => {
    onSelectResult(item.section, item.subtab, item.id);
    setSearchTerm('');
    if (onCloseModal) {
      onCloseModal();
    }
  };

  const getSectionIcon = (section: PortalSectionId) => {
    switch (section) {
      case 'comunidad':
        return <HeartPulse className="w-4 h-4 text-emerald-700 shrink-0" />;
      case 'servicios':
        return <Building2 className="w-4 h-4 text-sky-700 shrink-0" />;
      case 'institucional':
        return <GraduationCap className="w-4 h-4 text-amber-700 shrink-0" />;
      default:
        return <Search className="w-4 h-4 text-slate-600 shrink-0" />;
    }
  };

  return (
    <div className="w-full">
      {/* Unified Prominent Search Input Bar */}
      <div className="relative flex items-center">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-[#054aab]" />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Buscar síntomas, guardia 24hs, CAPS rurales, agentes, turnos o programas..."
          className="w-full pl-12 pr-12 py-3.5 sm:py-4 text-sm sm:text-base text-slate-900 bg-white border border-white/20 rounded-2xl shadow-xl focus:outline-none focus:ring-4 focus:ring-sky-300/40 transition-all placeholder:text-slate-500"
          aria-label="Buscador principal del Hospital Dr. Mario V. Stivala"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm('')}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-slate-800 cursor-pointer"
            title="Borrar búsqueda"
            aria-label="Borrar búsqueda"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Clear Search Suggestions (when empty in Hero) */}
      {showSuggestions && !searchTerm && (
        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-slate-200">
          <span className="font-semibold text-sky-200">Búsquedas frecuentes:</span>
          {SEARCH_SUGGESTIONS.map((sug, idx) => (
            <React.Fragment key={sug.label}>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('todos');
                  setSearchTerm(sug.query);
                  inputRef.current?.focus();
                }}
                className="text-white/95 hover:text-white underline underline-offset-4 decoration-sky-300/60 hover:decoration-white font-medium transition-colors cursor-pointer"
              >
                {sug.label}
              </button>
              {idx < SEARCH_SUGGESTIONS.length - 1 && (
                <span className="text-sky-300/50" aria-hidden="true">
                  ·
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      {/* Filter Tabs when search active */}
      {searchTerm && (
        <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <button
            type="button"
            onClick={() => setSelectedCategory('todos')}
            className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              selectedCategory === 'todos'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'bg-white/90 text-slate-700 hover:bg-white'
            }`}
          >
            Todos ({matchingAllCount})
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory('comunidad')}
            className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              selectedCategory === 'comunidad'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-white/90 text-slate-700 hover:bg-white'
            }`}
          >
            Pacientes y Comunidad
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory('servicios')}
            className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              selectedCategory === 'servicios'
                ? 'bg-[#054aab] text-white shadow-xs'
                : 'bg-white/90 text-slate-700 hover:bg-white'
            }`}
          >
            Hospital y Servicios
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory('institucional')}
            className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              selectedCategory === 'institucional'
                ? 'bg-amber-700 text-white shadow-xs'
                : 'bg-white/90 text-slate-700 hover:bg-white'
            }`}
          >
            Docencia e Investigación UNT
          </button>
        </div>
      )}

      {/* Live Results List */}
      {searchTerm && (
        <div className="mt-3 max-h-96 overflow-y-auto divide-y divide-slate-100 bg-white border border-slate-200 rounded-2xl shadow-2xl">
          {results.length > 0 ? (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                className="w-full text-left p-3.5 hover:bg-sky-50/70 transition-colors flex items-start gap-3 group focus:outline-none focus:bg-sky-50 cursor-pointer"
              >
                <div className="mt-0.5 p-1.5 bg-slate-50 group-hover:bg-white rounded-lg border border-slate-200/80 transition-colors">
                  {getSectionIcon(item.section)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-slate-700 mb-0.5">
                    <span className="font-semibold text-sky-900">{item.categoryLabel}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-950 group-hover:text-sky-900 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-800 line-clamp-2 mt-0.5 leading-relaxed">
                    {item.snippet}
                  </p>
                </div>
                <div className="flex items-center text-xs font-semibold text-sky-800 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap self-center">
                  <span>Ver módulo</span>
                  <ChevronRight className="w-4 h-4 ml-0.5" />
                </div>
              </button>
            ))
          ) : (
            <div className="p-8 text-center">
              <Search className="w-8 h-8 text-slate-500 mx-auto mb-2" />
              <p className="text-sm font-bold text-slate-900">
                No encontramos resultados para &quot;{searchTerm}&quot;
              </p>
              <p className="text-xs text-slate-700 mt-1 max-w-sm mx-auto leading-relaxed">
                Intentá buscando palabras clave como guardia, vacunas, un CAPS (ej. Los Pérez, San Ignacio), o especialidad médica.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
