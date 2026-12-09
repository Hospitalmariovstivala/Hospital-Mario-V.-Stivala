import React, { useState, useMemo } from 'react';
import {
  MapPin,
  Search,
  Phone,
  MessageCircle,
  Clock,
  Stethoscope,
  HeartPulse,
  CheckCircle2,
  UserCheck,
  ChevronDown,
  ChevronRight,
  Info,
  Mail,
  Users,
  AlertCircle,
  Home,
  X,
} from 'lucide-react';
import {
  capsList,
  healthSectorsList,
  teamReferralContacts,
  authoritiesList,
  CAPS,
} from '../data/hospitalData';
import { AgentAvatar } from './AgentAvatar';

interface TerritorialFinderProps {
  mode: 'caps' | 'ass';
  onOpenCapsModal: (caps: CAPS) => void;
  onOpenContacto?: () => void;
}

const normalizeSearchText = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const QUICK_CAPS_LOCALITIES = [
  'La Invernada',
  'Rumi Punco',
  'CIC',
  'Huasa Pampa',
  'Los Pérez',
  'Los Pizarros',
];

const QUICK_ASS_BARRIOS = [
  'Sector 1',
  'Sector 2',
  'Sector 4',
  'Sector 5',
  'Chacarita',
  'El Centro',
  'El Carmen',
  'Ruta 38',
  'Hipotecario',
  'San Gabriel',
];

export const TerritorialFinder: React.FC<TerritorialFinderProps> = ({
  mode,
  onOpenCapsModal,
  onOpenContacto,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedCapsIds, setExpandedCapsIds] = useState<string[]>(['caps-la-invernada']);

  const filteredCaps = useMemo(() => {
    if (!searchQuery.trim()) return capsList;
    const q = normalizeSearchText(searchQuery.trim());
    return capsList.filter((caps) => {
      const searchable = normalizeSearchText(
        [
          caps.name,
          caps.locality,
          caps.schedule,
          caps.description,
          ...caps.services,
          ...(caps.professionals?.map((p) => `${p.role} ${p.name} ${p.schedule || ''}`) || []),
          ...(caps.agents?.map((a) => `${a.name} ${a.phone}`) || []),
        ].join(' ')
      );
      return searchable.includes(q);
    });
  }, [searchQuery]);

  const filteredSectors = useMemo(() => {
    if (!searchQuery.trim()) return healthSectorsList;
    const q = normalizeSearchText(searchQuery.trim());
    return healthSectorsList.filter((sec) => {
      const searchable = normalizeSearchText(
        [
          sec.sectorNumber,
          sec.agentName || '',
          sec.contactPhone || '',
          sec.note || '',
          sec.description,
          ...sec.neighborhoods,
        ].join(' ')
      );
      return searchable.includes(q);
    });
  }, [searchQuery]);

  const filteredReferralContacts = useMemo(() => {
    if (!searchQuery.trim()) return teamReferralContacts;
    const q = normalizeSearchText(searchQuery.trim());
    return teamReferralContacts.filter((ref) =>
      normalizeSearchText([ref.name, ref.role, ref.phone, ref.description].join(' ')).includes(q)
    );
  }, [searchQuery]);

  const toggleCapsExpanded = (id: string) => {
    setExpandedCapsIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const areAllCapsExpanded =
    filteredCaps.length > 0 && filteredCaps.every((c) => expandedCapsIds.includes(c.id));

  const handleToggleAllCaps = () => {
    if (areAllCapsExpanded) {
      setExpandedCapsIds([]);
    } else {
      setExpandedCapsIds(filteredCaps.map((c) => c.id));
    }
  };

  const supervisor = authoritiesList.find((a) => a.id === 'auth-ass');
  const quickChips = mode === 'caps' ? QUICK_CAPS_LOCALITIES : QUICK_ASS_BARRIOS;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Dedicated Header Card */}
      <section
        className={`bg-white rounded-3xl border-2 p-5 sm:p-8 shadow-xs space-y-5 ${
          mode === 'caps' ? 'border-sky-200' : 'border-emerald-200'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
          <div className="space-y-2.5 lg:max-w-3xl">
            <span
              className={`text-xs sm:text-sm font-extrabold uppercase tracking-wider block ${
                mode === 'caps' ? 'text-[#054aab]' : 'text-emerald-800'
              }`}
            >
              {mode === 'caps'
                ? 'Área Operativa La Cocha · Red de Centros de Atención Primaria'
                : 'Hospital Dr. Mario V. Stivala · Cobertura Territorial de Barrios Próximos'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              {mode === 'caps'
                ? 'Información de CAPS Rurales y CIC de La Cocha'
                : 'Agentes Sociosanitarios (ASS) del Hospital y Barrios'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed text-justify">
              {mode === 'caps'
                ? 'Consultá las ubicaciones, horarios de atención, equipos médicos, servicios disponibles y agentes asignados en la Red de CAPS del Área Operativa La Cocha (La Invernada, Rumi Punco, CIC, Huasa Pampa Norte y Sud, Puesto Los Pérez y San Ignacio - Los Pizarros).'
                : 'Buscá por barrio, número de sector (1 al 5) o nombre para encontrar al Agente Sociosanitario (ASS) del Hospital Dr. Mario V. Stivala que recorre tu zona, ver su foto de referencia, acceder a sus teléfonos directos y contactar a las referentes o supervisión.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 shrink-0 lg:w-64 text-xs">
            {mode === 'caps' ? (
              <>
                <div className="p-3 bg-sky-50 rounded-xl border border-sky-200 flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#054aab] shrink-0" />
                  <span className="font-bold text-slate-900">7 CAPS y CIC en red</span>
                </div>
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center gap-2.5">
                  <Stethoscope className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span className="font-bold text-slate-900">Equipos médicos y horarios</span>
                </div>
              </>
            ) : (
              <>
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center gap-2.5">
                  <Home className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span className="font-bold text-slate-900">Sectores 1 al 5 del Hospital</span>
                </div>
                <div className="p-3 bg-sky-50 rounded-xl border border-sky-200 flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#054aab] shrink-0" />
                  <span className="font-bold text-slate-900">WhatsApp y llamada directa</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Search Bar */}
        <div className="space-y-3 pt-2 border-t border-slate-200">
          <div className="relative">
            <Search
              className={`w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none ${
                mode === 'caps' ? 'text-[#054aab]' : 'text-emerald-700'
              }`}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                mode === 'caps'
                  ? 'Buscá tu CAPS, paraje rural o médico (ej: La Invernada, Rumi Punco, CIC, Huasa Pampa, Los Pérez)...'
                  : 'Buscá por barrio, sector o agente (ej: Chacarita, El Carmen, Sector 4, Exequiel, Soledad)...'
              }
              aria-label={
                mode === 'caps'
                  ? 'Buscador de CAPS del Área Operativa La Cocha'
                  : 'Buscador de Agentes Sociosanitarios por barrio, sector o nombre'
              }
              className={`w-full min-h-[56px] pl-12 pr-12 py-3 text-base bg-slate-50 border-2 border-slate-300 rounded-2xl text-slate-900 placeholder-slate-500 focus:bg-white focus:ring-4 focus:outline-none transition-all ${
                mode === 'caps'
                  ? 'focus:ring-sky-500/20 focus:border-[#054aab]'
                  : 'focus:ring-emerald-500/20 focus:border-emerald-700'
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-slate-200 text-slate-700 hover:bg-slate-300 cursor-pointer"
                aria-label="Limpiar búsqueda"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Quick Locality / Barrio Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-slate-800 mr-1">
                {mode === 'caps' ? 'CAPS y localidades:' : 'Barrios y sectores:'}
              </span>
              {quickChips.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setSearchQuery(loc)}
                  className={`px-3 py-1.5 min-h-[36px] rounded-xl border font-semibold transition-colors cursor-pointer ${
                    normalizeSearchText(searchQuery) === normalizeSearchText(loc)
                      ? mode === 'caps'
                        ? 'bg-[#054aab] text-white border-[#054aab]'
                        : 'bg-emerald-700 text-white border-emerald-700'
                      : mode === 'caps'
                      ? 'bg-sky-50 hover:bg-sky-100 text-sky-900 border-sky-200'
                      : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-950 border-emerald-200'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>

            {mode === 'caps' && filteredCaps.length > 0 && (
              <button
                type="button"
                onClick={handleToggleAllCaps}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[42px] rounded-xl bg-sky-50 hover:bg-sky-100 text-[#054aab] border border-sky-200 text-xs font-bold cursor-pointer shrink-0"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${areAllCapsExpanded ? 'rotate-180' : ''}`}
                />
                <span>{areAllCapsExpanded ? 'Contraer todos los CAPS' : 'Desplegar todos los CAPS'}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Empty Search Result */}
      {((mode === 'caps' && filteredCaps.length === 0) ||
        (mode === 'ass' && filteredSectors.length === 0 && filteredReferralContacts.length === 0)) && (
        <div className="bg-white p-10 rounded-3xl border-2 border-slate-200 text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-slate-500 mx-auto" />
          <h3 className="text-lg font-extrabold text-slate-950">
            {mode === 'caps'
              ? `No encontramos CAPS con "${searchQuery}"`
              : `No encontramos sectores o barrios con "${searchQuery}"`}
          </h3>
          <p className="text-sm text-slate-800 max-w-lg mx-auto text-justify">
            {mode === 'caps'
              ? 'Probá buscando por localidad (La Invernada, Rumi Punco, Huasa Pampa, Los Pérez, Los Pizarros) o limpiá el buscador para ver los 7 CAPS.'
              : 'Probá buscando otro barrio, el número de sector (1 a 5) o comunicate con nuestras referentes de equipo (María Elisa Díaz o Agostina Guillén) o con la Mesa de Entrada del Hospital al (03865) 498-122.'}
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="px-5 py-3 min-h-[48px] bg-[#054aab] text-white rounded-2xl text-sm font-extrabold cursor-pointer"
          >
            {mode === 'caps' ? 'Mostrar todos los CAPS' : 'Mostrar todos los sectores y agentes'}
          </button>
        </div>
      )}

      {/* PART 1: RED DE CAPS RURALES */}
      {mode === 'caps' && filteredCaps.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-1">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
                Red de CAPS Rurales y CIC ({filteredCaps.length})
              </h3>
              <p className="text-sm text-slate-800">
                Tocá cada centro para ver dirección, días médicos, servicios y contactos directos por WhatsApp o llamada.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {filteredCaps.map((caps, index) => {
              const isExpanded =
                expandedCapsIds.includes(caps.id) || searchQuery.trim().length > 0;
              const centerNumber = String(index + 1).padStart(2, '0');

              return (
                <article
                  key={caps.id}
                  className={`rounded-2xl border-2 transition-all overflow-hidden ${
                    caps.isReferenceOnly
                      ? 'bg-gradient-to-br from-sky-50/40 via-white to-white border-slate-200 hover:border-sky-300 shadow-xs'
                      : isExpanded
                      ? 'bg-white border-sky-400 shadow-md'
                      : 'bg-white border-slate-200 hover:border-sky-300 shadow-xs'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleCapsExpanded(caps.id)}
                    aria-expanded={isExpanded}
                    className="w-full text-left p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center font-extrabold text-sm shrink-0 border ${
                          caps.isReferenceOnly
                            ? 'bg-sky-50 text-sky-800 border-sky-200'
                            : 'bg-[#054aab] text-white border-[#054aab]'
                        }`}
                      >
                        {centerNumber}
                      </div>

                      <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-700">
                          <span className="font-semibold text-sky-800">{caps.distance}</span>
                          {!caps.isReferenceOnly && caps.agents && caps.agents.length > 0 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-emerald-700">
                                {caps.agents.length} {caps.agents.length === 1 ? 'ASS asignada' : 'ASS asignadas'}
                              </span>
                            </>
                          )}
                        </div>

                        <h4 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                          {caps.name}
                        </h4>

                        {!caps.isReferenceOnly ? (
                          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-0.5 text-xs sm:text-sm text-slate-700">
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="w-4 h-4 text-[#054aab] shrink-0" />
                              <span>
                                <strong className="text-slate-900">Ubicación:</strong> {caps.locality}
                              </span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Clock className="w-4 h-4 text-emerald-700 shrink-0" />
                              <span>
                                <strong className="text-slate-900">Horarios:</strong> {caps.schedule}
                              </span>
                            </span>
                          </div>
                        ) : (
                          <p className="text-xs sm:text-sm text-slate-800">
                            Apartado institucional y de referencia en la red del Área Operativa La Cocha.
                          </p>
                        )}
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border self-end sm:self-center shrink-0 transition-colors ${
                        isExpanded
                          ? 'bg-sky-50 text-[#054aab] border-sky-200'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      <span>{isExpanded ? 'Ocultar detalles' : 'Desplegar detalles'}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="px-5 sm:px-6 pb-6 pt-4 border-t border-slate-100 space-y-6 animate-fadeIn">
                      <p className="text-xs sm:text-sm text-slate-800 leading-relaxed text-justify">
                        {caps.description}
                      </p>

                      {caps.professionals && caps.professionals.length > 0 && (
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#054aab]">
                            <Stethoscope className="w-4 h-4 shrink-0" />
                            <span>Equipo médico y profesionales</span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {caps.professionals.map((prof, idx) => (
                              <div
                                key={`${caps.id}-prof-${idx}`}
                                className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-100 space-y-1"
                              >
                                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-800 block">
                                  {prof.role}
                                </span>
                                <p className="text-sm font-bold text-slate-900">{prof.name}</p>
                                {prof.schedule && (
                                  <p className="text-xs text-slate-700 inline-flex items-center gap-1.5 pt-0.5">
                                    <Clock className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                                    <span>{prof.schedule}</span>
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {(!caps.professionals || caps.professionals.length === 0) &&
                        !caps.isReferenceOnly &&
                        caps.services.length > 0 && (
                          <div className="space-y-3">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
                              <HeartPulse className="w-4 h-4 shrink-0" />
                              <span>Servicios disponibles</span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                              {caps.services.map((serv, idx) => (
                                <div
                                  key={`${caps.id}-serv-${idx}`}
                                  className="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs sm:text-sm font-semibold text-emerald-950"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                                  <span>{serv}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                      {caps.agents && caps.agents.length > 0 && (
                        <div className="space-y-3 pt-1">
                          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
                            <UserCheck className="w-4 h-4 shrink-0" />
                            <span>Agentes Sociosanitarios (ASS) y Contactos</span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                            {caps.agents.map((agent) => {
                              const cleanDigits = agent.phone.replace(/\D/g, '');
                              return (
                                <div
                                  key={`${caps.id}-${agent.name}`}
                                  className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between space-y-3"
                                >
                                  <div>
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-700 block">
                                      Agente Sociosanitario
                                    </span>
                                    <h5 className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">
                                      {agent.name}
                                    </h5>
                                    <p className="text-xs font-semibold text-[#054aab] inline-flex items-center gap-1 mt-1 tabular-nums">
                                      <Phone className="w-3.5 h-3.5 shrink-0" />
                                      <span>Contacto: {agent.phone}</span>
                                    </p>
                                  </div>

                                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/70">
                                    <a
                                      href={`https://wa.me/549${cleanDigits}?text=${encodeURIComponent(
                                        `Hola ${agent.name}, le escribo desde el portal del Hospital Dr. Mario V. Stivala por consultas sobre ${caps.name}.`
                                      )}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[42px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors flex-1"
                                    >
                                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                                      <span>WhatsApp</span>
                                    </a>

                                    <a
                                      href={`tel:+54${cleanDigits}`}
                                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[42px] rounded-xl bg-[#054aab] hover:bg-[#043b8a] text-white text-xs font-semibold transition-colors flex-1"
                                    >
                                      <Phone className="w-3.5 h-3.5 shrink-0" />
                                      <span>Llamar</span>
                                    </a>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {caps.isReferenceOnly && (
                        <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-100 space-y-3">
                          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-sky-950">
                            <Info className="w-4 h-4 text-[#054aab] shrink-0 mt-0.5" />
                            <p className="leading-relaxed text-justify">{caps.accessNotes}</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2.5 pt-1">
                            <a
                              href="tel:+543865498122"
                              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[42px] rounded-xl bg-[#054aab] hover:bg-[#043b8a] text-white text-xs font-semibold transition-colors tabular-nums"
                            >
                              <Phone className="w-3.5 h-3.5" />
                              <span>Mesa de Entrada: (03865) 498-122</span>
                            </a>
                            {onOpenContacto && (
                              <button
                                type="button"
                                onClick={onOpenContacto}
                                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[42px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer"
                              >
                                <Mail className="w-3.5 h-3.5" />
                                <span>Consultar al Hospital</span>
                              </button>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700">
                        <span>Área Operativa La Cocha · Sistema Provincial de Salud (SIPROSA)</span>
                        <button
                          type="button"
                          onClick={() => onOpenCapsModal(caps)}
                          className="inline-flex items-center gap-1 font-semibold text-[#054aab] hover:text-sky-900 transition-colors cursor-pointer"
                        >
                          <span>Abrir ficha completa para imprimir</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* PART 2: AGENTES SOCIOSANITARIOS Y SECTORES (1 AL 5) */}
      {mode === 'ass' && (filteredSectors.length > 0 || filteredReferralContacts.length > 0) && (
        <section className="space-y-6 pt-2">
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
              Agentes Sociosanitarios (ASS) y Sectores Barriales ({filteredSectors.length})
            </h3>
            <p className="text-sm text-slate-800 text-justify max-w-4xl leading-relaxed">
              Nexo directo casa por casa entre los barrios de La Cocha y el Hospital Dr. Mario V. Stivala para controles de embarazo, vacunas, enfermedades crónicas y turnos protegidos.
            </p>
          </div>

          {filteredSectors.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredSectors.map((sec) => (
                <article
                  key={sec.id}
                  className={`p-6 rounded-2xl border-2 transition-all flex flex-col justify-between space-y-5 ${
                    sec.isDivided
                      ? 'bg-gradient-to-br from-amber-50/70 to-white border-amber-200 hover:border-amber-300 shadow-xs'
                      : 'bg-white border-slate-200 hover:border-sky-400 hover:shadow-md shadow-xs'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                      <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#054aab]">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{sec.sectorNumber}</span>
                      </div>
                      <span
                        className={`text-xs font-semibold ${
                          sec.isDivided ? 'text-amber-800' : 'text-emerald-800'
                        }`}
                      >
                        {sec.isDivided ? 'Cobertura compartida' : 'Agente Asignado'}
                      </span>
                    </div>

                    {sec.isDivided ? (
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-amber-100/90 border-2 border-amber-200 ring-4 ring-amber-50 text-amber-800 flex items-center justify-center shrink-0">
                          <Users className="w-8 h-8" />
                        </div>
                        <div className="space-y-1 min-w-0">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 block">
                            Estado del Sector
                          </span>
                          <h4 className="text-lg font-extrabold text-slate-900 leading-snug">
                            {sec.note || 'Sector dividido entre agentes'}
                          </h4>
                          <p className="text-xs text-slate-800">
                            Asignación según ubicación de vivienda
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-4 sm:gap-5">
                        <AgentAvatar
                          name={sec.agentName || sec.sectorNumber}
                          avatarUrl={sec.avatarUrl}
                          initials={sec.avatarInitials}
                          placeholderLabel={sec.avatarPlaceholderLabel}
                          variant="sector"
                        />
                        <div className="min-w-0 space-y-1">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-800 block">
                            Agente Sociosanitario (ASS)
                          </span>
                          <h4 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
                            {sec.agentName}
                          </h4>
                          {sec.contactPhone && (
                            <p className="text-xs sm:text-sm font-semibold text-slate-700 inline-flex items-center gap-1.5 tabular-nums">
                              <Phone className="w-3.5 h-3.5 text-[#054aab] shrink-0" />
                              <span>{sec.contactPhone}</span>
                            </p>
                          )}
                          {sec.avatarPlaceholderLabel && !sec.avatarUrl && (
                            <span className="text-[11px] text-slate-700 block">
                              {sec.avatarPlaceholderLabel}
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {sec.neighborhoods.length > 0 && (
                      <div className="space-y-2 pt-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 block">
                          Barrios a cargo ({sec.neighborhoods.length}):
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {sec.neighborhoods.map((barrio) => {
                            const isMatch =
                              searchQuery.trim().length > 0 &&
                              normalizeSearchText(barrio).includes(
                                normalizeSearchText(searchQuery.trim())
                              );
                            return (
                              <span
                                key={barrio}
                                className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                                  isMatch
                                    ? 'bg-sky-100 text-sky-950 border-sky-400 font-bold'
                                    : 'bg-slate-50 text-slate-700 border-slate-200/80'
                                }`}
                              >
                                {barrio}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed text-justify">
                      {sec.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
                    {sec.contactPhone ? (
                      <>
                        <a
                          href={`https://wa.me/549${sec.contactPhone}?text=${encodeURIComponent(
                            `Hola ${sec.agentName}, le escribo desde el portal del Hospital Dr. Mario V. Stivala por consultas sobre el ${sec.sectorNumber}.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition-colors shadow-2xs"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>WhatsApp</span>
                        </a>

                        <a
                          href={`tel:+54${sec.contactPhone}`}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#054aab] hover:bg-[#043b8a] text-white text-xs sm:text-sm font-semibold transition-colors shadow-2xs tabular-nums"
                        >
                          <Phone className="w-4 h-4" />
                          <span>Llamar ({sec.contactPhone})</span>
                        </a>
                      </>
                    ) : (
                      <>
                        <a
                          href="tel:+543865498122"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#054aab] hover:bg-[#043b8a] text-white text-xs sm:text-sm font-semibold transition-colors shadow-2xs tabular-nums"
                        >
                          <Phone className="w-4 h-4" />
                          <span>Mesa de Entrada: (03865) 498-122</span>
                        </a>
                        {onOpenContacto && (
                          <button
                            type="button"
                            onClick={onOpenContacto}
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                          >
                            <Mail className="w-4 h-4" />
                            <span>Consultar al Hospital</span>
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Referentes de Equipo ASS */}
          {filteredReferralContacts.length > 0 && (
            <div className="bg-gradient-to-br from-sky-50/70 via-white to-emerald-50/50 p-6 sm:p-7 rounded-2xl border border-sky-200/80 shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-sky-100 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-800 block mb-1">
                    Coordinación y Orientación Comunitaria
                  </span>
                  <h4 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    Otros contactos de referencia del equipo
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-800 max-w-md text-justify leading-relaxed">
                  Si tu domicilio pertenece a un sector dividido o necesitás orientación general sobre Agentes Sociosanitarios, comunicate con nuestras referentes.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredReferralContacts.map((ref) => (
                  <div
                    key={ref.id}
                    className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-sky-400 hover:shadow-md transition-all flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 sm:gap-5">
                        <AgentAvatar
                          name={ref.name}
                          avatarUrl={ref.avatarUrl}
                          initials={ref.avatarInitials}
                          placeholderLabel={ref.avatarPlaceholderLabel}
                          variant="referral"
                        />
                        <div className="min-w-0 space-y-1">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 block">
                            Referente del Equipo ASS
                          </span>
                          <h5 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
                            {ref.name}
                          </h5>
                          <p className="text-xs sm:text-sm font-semibold text-slate-700 inline-flex items-center gap-1.5 tabular-nums">
                            <Phone className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                            <span>{ref.phone}</span>
                          </p>
                          {ref.avatarPlaceholderLabel && !ref.avatarUrl && (
                            <span className="text-[11px] text-slate-700 block">
                              {ref.avatarPlaceholderLabel}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-800 leading-relaxed text-justify">
                        {ref.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
                      <a
                        href={`https://wa.me/549${ref.phone}?text=${encodeURIComponent(
                          `Hola ${ref.name}, le escribo desde el portal del Hospital Dr. Mario V. Stivala por una consulta sobre Agentes Sociosanitarios.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition-colors shadow-2xs"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>WhatsApp</span>
                      </a>

                      <a
                        href={`tel:+54${ref.phone}`}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#054aab] hover:bg-[#043b8a] text-white text-xs sm:text-sm font-semibold transition-colors shadow-2xs tabular-nums"
                      >
                        <Phone className="w-4 h-4" />
                        <span>Llamar ({ref.phone})</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Supervisor ASS */}
          {supervisor && (
            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-sky-200 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#054aab]">
                  {supervisor.role}
                </span>
                {supervisor.availability && (
                  <span className="text-xs font-semibold text-slate-800">
                    Disponibilidad: {supervisor.availability}
                  </span>
                )}
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  <AgentAvatar
                    name={supervisor.name}
                    avatarUrl={supervisor.avatarUrl}
                    initials={supervisor.avatarInitials}
                    placeholderLabel={supervisor.avatarPlaceholderLabel}
                    photoBadgeText="Supervisor"
                    variant="referral"
                  />
                  <div className="space-y-1 min-w-0">
                    <h4 className="text-lg sm:text-xl font-extrabold text-slate-900">
                      {supervisor.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed text-justify max-w-2xl">
                      {supervisor.bio}
                    </p>
                  </div>
                </div>

                {supervisor.contactPhone && (() => {
                  const supDigits = supervisor.contactPhone.replace(/\D/g, '');
                  return (
                    <div className="flex flex-wrap sm:flex-col items-stretch gap-2 shrink-0">
                      <a
                        href={`https://wa.me/549${supDigits}?text=${encodeURIComponent(
                          `Hola ${supervisor.name}, le escribo desde el portal del Hospital Dr. Mario V. Stivala por consultas sobre Agentes Sociosanitarios.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition-colors shadow-2xs whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={`tel:+54${supDigits}`}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#054aab] hover:bg-[#043b8a] text-white text-xs sm:text-sm font-semibold transition-colors shadow-2xs tabular-nums whitespace-nowrap"
                      >
                        <Phone className="w-4 h-4" />
                        <span>Llamar ({supervisor.contactPhone})</span>
                      </a>
                    </div>
                  );
                })()}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
