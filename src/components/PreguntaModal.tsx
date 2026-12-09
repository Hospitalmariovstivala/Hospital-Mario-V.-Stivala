import React, { useState } from 'react';
import { X, HelpCircle, Send, CheckCircle2, Phone, ChevronDown, ChevronUp } from 'lucide-react';
import { PortalSectionId } from '../data/hospitalData';

interface PreguntaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateSection: (section: PortalSectionId, subtab?: string) => void;
}

export const PreguntaModal: React.FC<PreguntaModalProps> = ({
  isOpen,
  onClose,
  onNavigateSection,
}) => {
  const [activeTab, setActiveTab] = useState<'faq' | 'formulario'>('faq');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  // Form state
  const [nombre, setNombre] = useState('');
  const [contacto, setContacto] = useState('');
  const [sector, setSector] = useState('mesa-entradas');
  const [consulta, setConsulta] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const faqs = [
    {
      q: '¿Cómo puedo sacar un turno para consultorios externos?',
      a: 'Puede solicitar turno presencialmente en Mesa de Entradas (Lunes a Viernes de 06:30 a 12:00 hs) o telefónicamente al (03865) 498-122 de 07:30 a 13:00 hs. Si reside en parajes rurales, su enfermero o agente sanitario del CAPS puede tramitarlo directamente por sistema protegido.',
      section: 'comunidad' as const,
      subtab: 'faq-hospital',
      linkText: 'Ver preguntas frecuentes y estudios',
    },
    {
      q: '¿Qué hacer ante una urgencia médica o picadura de alacrán?',
      a: 'Concurra de inmediato a la Guardia 24 horas del hospital (Av. San Martín s/n, La Cocha) o comuníquese a la línea de guardia (03865) 498-120 o al 107. Aplique hielo en la picadura y no realice torniquetes ni cortes.',
      section: 'comunidad' as const,
      subtab: 'cuidados-casa',
      linkText: 'Ver guías de cuidados en casa y pautas de alarma',
    },
    {
      q: '¿Qué días atiende el médico en mi CAPS rural?',
      a: 'Cada uno de los CAPS dependientes (La Invernada, Rumi Punco, CIC, Huasa Pampa Norte/Sud, Puesto Los Pérez y San Ignacio - Los Pizarros) cuenta con horarios y personal asignado dentro del Área Operativa La Cocha.',
      section: 'comunidad' as const,
      subtab: 'caps-info',
      linkText: 'Ir a Información de CAPS',
    },
    {
      q: '¿Qué vacunas y medicamentos se entregan gratuitamente?',
      a: 'Todas las vacunas del Calendario Nacional de Vacunación se aplican gratis en el Vacunatorio sin necesidad de turno previo. Además, a través del Programa Remediar en la Farmacia oficial se dispensan medicamentos esenciales con receta.',
      section: 'servicios' as const,
      subtab: 'especialidades-horarios',
      linkText: 'Ver servicios intermedios y horarios',
    },
    {
      q: '¿Cómo coordinar la Pasantía Rural de la UNT?',
      a: 'La rotación de la Práctica Final Obligatoria (PFO) se coordina directamente a través de la Cátedra de la Facultad de Medicina y por correo oficial: pasantia.hospitalmariovstivala@gmail.com.',
      section: 'institucional' as const,
      subtab: 'sede-guia-pfo',
      linkText: 'Ver información de Pasantía Rural UNT',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consulta.trim() || !nombre.trim()) return;
    setSubmitted(true);
  };

  const handleResetForm = () => {
    setSubmitted(false);
    setNombre('');
    setContacto('');
    setConsulta('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-emerald-700 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-xl">
              <HelpCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-tight">Hacer una pregunta</h3>
              <p className="text-xs text-emerald-100 mt-0.5">
                Centro de orientación ciudadana · Hospital Dr. Mario V. Stivala
              </p>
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

        {/* Modal Navigation Tabs */}
        <div className="flex items-center border-b border-slate-200 bg-slate-50 px-6 pt-3 gap-2">
          <button
            onClick={() => setActiveTab('faq')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'faq'
                ? 'border-emerald-700 text-emerald-900 bg-white rounded-t-lg'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Preguntas Frecuentes
          </button>
          <button
            onClick={() => setActiveTab('formulario')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'formulario'
                ? 'border-emerald-700 text-emerald-900 bg-white rounded-t-lg'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Enviar Consulta al Hospital
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-4 text-slate-800">
          {activeTab === 'faq' && (
            <div className="space-y-3">
              <p className="text-xs sm:text-sm text-slate-800 mb-2 leading-relaxed">
                Respuestas inmediatas a las dudas más habituales sobre atención, turnos y servicios en La Cocha:
              </p>

              {faqs.map((faq, index) => {
                const isOpen = expandedFaq === index;
                return (
                  <div
                    key={index}
                    className="border border-slate-200 rounded-xl overflow-hidden transition-all bg-white"
                  >
                    <button
                      onClick={() => setExpandedFaq(isOpen ? null : index)}
                      className="w-full p-3.5 text-left flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm font-bold text-slate-950">
                        {faq.q}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-emerald-700 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-700 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-3.5 pb-3.5 pt-1 text-xs sm:text-sm text-slate-800 space-y-2.5 border-t border-slate-100 bg-slate-50/50">
                        <p className="leading-relaxed text-justify">{faq.a}</p>
                        <div>
                          <button
                            onClick={() => {
                              onClose();
                              onNavigateSection(faq.section, faq.subtab);
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 underline cursor-pointer"
                          >
                            <span>{faq.linkText}</span>
                            <span>→</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'formulario' && (
            <div>
              {submitted ? (
                <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-base font-bold text-emerald-950">
                    ¡Consulta registrada exitosamente!
                  </h4>
                  <p className="text-xs text-emerald-900 max-w-md mx-auto leading-relaxed">
                    Muchas gracias <strong>{nombre}</strong>. Su consulta ha sido canalizada al sector de <strong>{sector === 'mesa-entradas' ? 'Mesa de Entradas y Turnos' : sector === 'guardia' ? 'Servicio de Guardia' : 'Atención Primaria (CAPS)'}</strong>.
                  </p>
                  <p className="text-xs sm:text-sm text-slate-800">
                    Si su consulta requiere respuesta urgente, le sugerimos comunicarse directamente al teléfono: <strong>(03865) 498-122</strong>.
                  </p>
                  <div className="pt-2">
                    <button
                      onClick={handleResetForm}
                      className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                    >
                      Hacer otra pregunta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                    Complete los datos para remitir su inquietud a la administración o al equipo sanitario del Hospital Dr. Mario V. Stivala:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Nombre y Apellido *
                      </label>
                      <input
                        type="text"
                        required
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        placeholder="Ej. Juan Pérez"
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Teléfono o WhatsApp (Opcional)
                      </label>
                      <input
                        type="text"
                        value={contacto}
                        onChange={(e) => setContacto(e.target.value)}
                        placeholder="Ej. 3865-123456"
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Área o Sector de la Consulta
                    </label>
                    <select
                      value={sector}
                      onChange={(e) => setSector(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
                    >
                      <option value="mesa-entradas">Turnos y Consultorios Externos</option>
                      <option value="caps">Centros de Salud Rurales (CAPS)</option>
                      <option value="farmacia">Farmacia Oficial y Remediar</option>
                      <option value="guardia">Guardia y Urgencias</option>
                      <option value="pasantia">Pasantía Rural UNT / Docencia</option>
                      <option value="otro">Otras consultas generales</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Detalle de su pregunta o consulta *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={consulta}
                      onChange={(e) => setConsulta(e.target.value)}
                      placeholder="Escriba aquí su duda sobre turnos, especialidades, documentación necesaria o atención en su paraje..."
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Enviar pregunta</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Footer info bar */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-800">
          <div className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-emerald-700" />
            <span>Teléfono de Turnos: <strong>(03865) 498-122</strong></span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-900 font-semibold rounded-lg text-xs transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
