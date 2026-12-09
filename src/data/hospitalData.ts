import epiAsisSheetImg from '../assets/images/epi_asis_la_cocha_sheet_1796800664119.jpg';
import epiCardioSheetImg from '../assets/images/epi_cardio_survey_sheet_1796800665650.jpg';
import epiRuralSheetImg from '../assets/images/epi_rural_fieldwork_sheet_1796800664623.jpg';

export interface Authority {
  id: string;
  name: string;
  role: string;
  area: string;
  specialtyOrTitle?: string;
  availability?: string;
  contactPhone?: string;
  avatarUrl?: string;
  avatarInitials?: string;
  avatarPlaceholderLabel?: string;
  isDirection?: boolean;
  bio: string;
}

export interface HospitalService {
  id: string;
  name: string;
  description: string;
  schedule: string;
  location: string;
  requirements: string[];
  features: string[];
  badge: string;
  category?: 'emergencias-basicos' | 'especialidades' | 'diagnostico-estudios' | 'programas-especializados';
  categoryLabel?: string;
  professionals?: string[];
  days?: string;
  hours?: string;
  turnInstructions?: string;
  turnType?: '24hs' | 'mesa-entrada' | 'orden-llegada' | 'obstetricia' | 'turno-previo';
  iconType?: string;
}

export type DetailedHospitalService = HospitalService;

export interface CAPSProfessional {
  role: string;
  name: string;
  schedule?: string;
}

export interface CAPSAgentContact {
  name: string;
  phone: string;
}

export interface CAPS {
  id: string;
  name: string;
  locality: string;
  distance: string;
  inCharge: string;
  schedule: string;
  phone: string;
  services: string[];
  description: string;
  accessNotes: string;
  professionals?: CAPSProfessional[];
  agents?: CAPSAgentContact[];
  isReferenceOnly?: boolean;
}

export interface HealthGuide {
  id: string;
  title: string;
  category: 'urgencias' | 'domiciliario' | 'prevencion' | 'alacranismo';
  summary: string;
  urgencyLevel: 'inmediato' | 'atencion-pronta' | 'cuidado-casa';
  alarmSigns: string[];
  whatToDo: string[];
  whatNotToDo: string[];
}

export interface HealthProgram {
  id: string;
  title: string;
  area: string;
  description: string;
  targetAudience: string;
  activities: string[];
  schedule: string;
  contact: string;
}

export interface DiseaseInfo {
  id: string;
  name: string;
  definition: string;
  symptoms: string[];
  treatment: string;
  prevention: string[];
  localAssistance: string;
}

export interface ContraceptiveMethod {
  id: string;
  name: string;
  type: string;
  description: string;
  duration: string;
  effectiveness: string;
  freeSupply: boolean;
  howToAccess: string;
}

export interface FAQItemSSR {
  id: number;
  pregunta: string;
  respuesta: string;
  categoria: 'Anticonceptivos' | 'Acceso y Gratuidad' | 'Derechos y Adolescencia' | 'Infecciones (ITS) y Prevención' | 'Mitos y Dudas' | 'Cuidado, Higiene y Placer';
  tags: string[];
  destacada?: boolean;
}

export interface Recipe {
  id: string;
  title: string;
  prepTime: string;
  servings: string;
  category: string;
  ingredients: string[];
  instructions: string[];
  healthBenefits: string;
  nutritionTip?: string;
  costEstimate: 'Bajo y accesible' | 'Muy económico';
}

export interface MedicalSpecialty {
  id: string;
  specialty: string;
  doctor: string;
  matricula: string;
  days: string;
  hours: string;
  room: string;
  turnMode: 'Programado con anticipación' | 'Demanda espontánea matutina';
  requirements: string[];
}

export interface RuralInternshipProject {
  id: string;
  title: string;
  location: string;
  year: string;
  summary: string;
  impact: string;
  activities: string[];
}

export interface OfficialProgramBlockItem {
  label?: string;
  text: string;
  url?: string;
  linkLabel?: string;
  email?: string;
}

export interface OfficialProgramBlock {
  heading: string;
  intro?: string;
  items?: OfficialProgramBlockItem[];
  warningNote?: string;
  closingHighlight?: string;
  externalLink?: {
    label: string;
    url: string;
    kind: 'web' | 'maps' | 'drive' | 'email';
  };
}

export interface OfficialProgramItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: 'comunicacion' | 'terreno' | 'plazas-cronicas' | 'salud-sexual';
  categoryLabel: string;
  subtabTarget: 'comunicacion-comunitaria' | 'todos-programas' | 'salud-sexual';
  scheduleMeta: string;
  description: string;
  // Campos preparados para vincular la carpeta de Google Drive específica de cada programa
  driveFolderId: string;
  driveFolderUrl: string;
  galleryLabel: string;
  galleryCaptions: string[];
  blocks: OfficialProgramBlock[];
}

export interface HealthSectorAgent {
  id: string;
  sectorNumber: string;
  agentName?: string;
  contactPhone?: string;
  avatarUrl?: string;
  avatarInitials?: string;
  avatarPlaceholderLabel?: string;
  neighborhoods: string[];
  isDivided?: boolean;
  note?: string;
  description: string;
}

export interface TeamReferralContact {
  id: string;
  name: string;
  role: string;
  phone: string;
  avatarUrl?: string;
  avatarInitials?: string;
  avatarPlaceholderLabel?: string;
  description: string;
}

export interface HomeCareGuide19 {
  id: number;
  title: string;
  emoji: string;
  visualSuggestion: string;
  careHeading: string;
  careItems: string[];
  extraTip?: string;
  urgentHeading?: string;
  urgentItems?: string[];
  colorKey:
    | 'blue'
    | 'teal'
    | 'sky'
    | 'amber'
    | 'emerald'
    | 'indigo'
    | 'violet'
    | 'rose'
    | 'orange'
    | 'green';
}

export type PortalSectionId = 'comunidad' | 'servicios' | 'institucional';

export interface SearchResultItem {
  id: string;
  title: string;
  section: PortalSectionId;
  subtab: string;
  categoryLabel: string;
  snippet: string;
  tags: string[];
}

export const hospitalGeneralInfo = {
  name: 'Hospital Dr. Mario V. Stivala',
  city: 'La Cocha, Tucumán',
  address: 'Av. San Martín y Belgrano s/n, La Cocha (CP 4162)',
  phoneEmergencies: '(03865) 498-120',
  phoneAppointments: '(03865) 498-122',
  siprosaLine: '0800-4444-999 / Emergencias: 107',
  emailPasantia: 'pasantia.hospitalmariovstivala@gmail.com',
  level: 'Hospital Nivel II - Cabecera del Área Operativa La Cocha',
  region: 'Sur Tucumano - Sistema Provincial de Salud (SIPROSA)',
  coverage: 'Más de 20.000 habitantes en la cabecera departamental y parajes rurales circundantes',
  heroImage: '/src/assets/images/hospital_exterior_facade_1793059422674.jpg',
  internshipImage: '/src/assets/images/rural_health_pasantia_1793059423497.jpg',
  nutritionImage: '/src/assets/images/healthy_nutrition_produce_1793059423601.jpg',
  teamImage: '/src/assets/images/medical_team_care_1793059423451.jpg',
};

export const authoritiesList: Authority[] = [
  {
    id: 'auth-direccion',
    name: 'Dra. Sofía Valeria Robles',
    role: 'DIRECCIÓN DEL ÁREA OPERATIVA LA COCHA',
    area: 'Dirección General · Área Operativa La Cocha',
    specialtyOrTitle: 'Médica Tocoginecóloga',
    avatarUrl: '/assets/aistudio/Sof_a_Robles_548d6670',
    avatarInitials: 'SR',
    avatarPlaceholderLabel: 'Espacio asignado para la foto de la Dra. Sofía Valeria Robles',
    isDirection: true,
    bio: 'Médica Tocoginecóloga a cargo de la Dirección del Área Operativa La Cocha y del Hospital Dr. Mario V. Stivala, conduciendo la articulación sanitaria entre el hospital cabecera, los Centros de Atención Primaria de la Salud (CAPS) y los equipos territoriales del sur tucumano.',
  },
  {
    id: 'auth-enfermeria',
    name: 'Gabriela Amaya',
    role: 'Jefa de Enfermería',
    area: 'Jefatura de Enfermería · Hospital Dr. Mario V. Stivala',
    specialtyOrTitle: 'Licenciada en Enfermería (UNT), 19 años de servicio',
    availability: 'Lunes a viernes de 7 a 13 hs.',
    avatarUrl: 'https://lh3.googleusercontent.com/d/10Pt0zmk7uJK0pqyaitimiwLCx6yaxSZ7=s600',
    avatarInitials: 'GA',
    avatarPlaceholderLabel: 'Espacio asignado para la foto de Gabriela Amaya',
    bio: 'Licenciada en Enfermería (UNT), 19 años de servicio. Coordina la organización asistencial, las rondas de cuidado y la calidad de atención del equipo de enfermería en el área operativa.',
  },
  {
    id: 'auth-caps',
    name: 'Noelia Luna',
    role: 'Coordinadora de CAPS Área Operativa La Cocha',
    area: 'Coordinación de Atención Primaria (CAPS)',
    specialtyOrTitle: 'Licenciada en Enfermería (UNT), 9 años de servicio. Especialista en Enfermería Comunitaria',
    availability: 'Lunes a viernes de 7 a 13 hs.',
    avatarUrl: 'https://lh3.googleusercontent.com/d/1NNEl8lHNUUcFXuhihFK8BBTvU14pdY79=s600',
    avatarInitials: 'NL',
    avatarPlaceholderLabel: 'Espacio asignado para la foto de Noelia Luna',
    bio: 'Licenciada en Enfermería (UNT), 9 años de servicio. Especialista en Enfermería Comunitaria. Articula el funcionamiento, las prestaciones y el seguimiento territorial de la red de CAPS del Área Operativa La Cocha.',
  },
  {
    id: 'auth-guardia',
    name: 'Marisol Lencinas',
    role: 'Coordinadora de Guardia Mayor',
    area: 'Coordinación de Guardia y Emergencias',
    specialtyOrTitle: 'Licenciada en Enfermería (UNT), 13 años de servicio',
    availability: 'Lunes a viernes de 7 a 13 hs.',
    avatarUrl: 'https://lh3.googleusercontent.com/d/1BYrndxnfxZz06NDrrKXmaD2QaREbd6BR=s600',
    avatarInitials: 'ML',
    avatarPlaceholderLabel: 'Espacio asignado para la foto de Marisol Lencinas',
    bio: 'Licenciada en Enfermería (UNT), 13 años de servicio. Lidera la coordinación operativa de la Guardia Mayor para garantizar una respuesta organizada, continua y oportuna ante urgencias y emergencias.',
  },
  {
    id: 'auth-ass',
    name: 'Gustavo Gabriel Galbán',
    role: 'Supervisor de ASS (Agentes Sociosanitarios)',
    area: 'Supervisión Territorial de Agentes Sociosanitarios',
    specialtyOrTitle: 'Supervisión de Agentes Sociosanitarios (ASS)',
    availability: 'Lunes a viernes de 7 a 13 hs.',
    contactPhone: '3865574108',
    avatarUrl: 'https://lh3.googleusercontent.com/d/1HtpiG4h_jDtQtyLkqAYs3uu2oIWWipHe=s600',
    avatarInitials: 'GG',
    avatarPlaceholderLabel: 'Espacio asignado para la foto de Gustavo Gabriel Galbán',
    bio: 'A cargo de la supervisión y organización territorial del equipo de Agentes Sociosanitarios (ASS) en los distintos sectores de La Cocha, acompañando el relevamiento familiar casa por casa y el vínculo directo con la comunidad.',
  },
];

export const hospitalServicesList: HospitalService[] = [
  // 1. Servicios de Emergencia e Internos Básicos
  {
    id: 'serv-guardia',
    name: 'Guardia (24 hs) y Emergencias Médicas',
    category: 'emergencias-basicos',
    categoryLabel: 'Servicios de Emergencia e Internos Básicos',
    professionals: ['Médicos de Guardia Permanente', 'Equipo de Enfermería de Emergencias'],
    schedule: 'Todos los días, las 24 horas',
    days: 'Lunes a Domingos',
    hours: '24 horas',
    turnInstructions: 'Atención de urgencias y emergencias las 24 horas por gravedad (Triaje oficial: Rojo, Naranja, Amarillo, Verde y Azul), no por orden de llegada.',
    turnType: '24hs',
    description: 'Atención de urgencias y emergencias médicas todos los días, las 24 horas. Clasificación inmediata por Triaje según gravedad (Ministerio de Salud Pública — Gobierno de Tucumán) y Shockroom equipado para estabilización crítica.',
    location: 'Acceso exclusivo por ala este (Entrada de Emergencias)',
    requirements: ['En la Guardia la atención es por gravedad y no por orden de llegada', 'Presentar DNI si está disponible (no excluyente en urgencias)'],
    features: ['Shockroom activo 24/7', 'Triaje oficial en 5 niveles (Rojo a Azul)', 'Médico y enfermería de guardia permanente', 'Ambulancias de derivación 107'],
    badge: 'Atención 24 hs',
    iconType: 'emergency',
  },
  {
    id: 'serv-farmacia',
    name: 'Farmacia Hospitalaria',
    category: 'emergencias-basicos',
    categoryLabel: 'Servicios de Emergencia e Internos Básicos',
    professionals: ['Farmacéuticos y Personal de Farmacia Oficial'],
    schedule: 'Lunes a viernes en turnos de mañana y tarde; Sábados por la mañana',
    days: 'Lunes a Sábados',
    hours: 'Lun a Vie: 08:00 a 12:00 hs y 16:00 a 20:00 hs | Sáb: 08:00 a 12:00 hs',
    turnInstructions: 'Lunes a viernes en turnos de mañana y tarde; Sábados por la mañana. Por orden de llegada.',
    turnType: 'orden-llegada',
    description: 'Dispensación y entrega gratuita de medicamentos esenciales provistos por el Ministerio de Salud y SIPROSA (Programa Remediar y botiquines provinciales).',
    location: 'Hall Central, contiguo a Mesa de Entrada',
    requirements: ['Receta médica oficial del hospital o CAPS de la red', 'DNI del paciente'],
    features: ['Medicamentos para patologías crónicas (diabetes, hipertensión)', 'Antibióticos y analgésicos', 'Insumos para curaciones', 'Gratuidad oficial'],
    badge: 'Mañana y Tarde / Sáb',
    iconType: 'pill',
  },
  {
    id: 'serv-enfermeria',
    name: 'Consultorio de Enfermería',
    category: 'emergencias-basicos',
    categoryLabel: 'Servicios de Emergencia e Internos Básicos',
    professionals: ['Equipo de Enfermeros Universitarios y Profesionales'],
    schedule: 'Lunes a viernes de 07:00 a 19:00 hs',
    days: 'Lunes a Viernes',
    hours: '07:00 a 19:00 hs (Horario corrido)',
    turnInstructions: 'Lunes a viernes de 07:00 a 19:00 hs. Atención por orden de llegada.',
    turnType: 'orden-llegada',
    description: 'Atención de enfermería ambulatoria para curaciones simples y complejas, administración de inyectables prescriptos, nebulizaciones y control continuo de signos vitales.',
    location: 'Sector Consultorios Externos, Planta Baja',
    requirements: ['Indicación médica para inyectables o curaciones', 'DNI del paciente'],
    features: ['Control de presión arterial, saturometría y glucemia capilar', 'Curación de heridas y retiro de puntos', 'Inyectables intramusculares', 'Nebulizaciones'],
    badge: '07:00 a 19:00 hs',
    iconType: 'activity',
  },
  {
    id: 'serv-vacunacion',
    name: 'Vacunación',
    category: 'emergencias-basicos',
    categoryLabel: 'Servicios de Emergencia e Internos Básicos',
    professionals: ['Vacunadores Oficiales SIPROSA'],
    schedule: 'Lunes a viernes de 07:00 a 19:00 hs',
    days: 'Lunes a Viernes',
    hours: '07:00 a 19:00 hs (Horario corrido)',
    turnInstructions: 'Lunes a viernes de 07:00 a 19:00 hs. Sin turno previo, por orden de llegada.',
    turnType: 'orden-llegada',
    description: 'Inmunización con todas las vacunas del Calendario Nacional Obligatorio de Vacunación para bebés, niños, adolescentes, embarazadas y adultos mayores.',
    location: 'Vacunatorio Central, Sector Consultorios',
    requirements: ['Carnet de vacunación previo', 'DNI del paciente'],
    features: ['Calendario Nacional completo gratuito', 'Vacunas antigripales y COVID-19', 'Vacuna VSR para embarazadas', 'Antitetánica y Doble Adultos'],
    badge: 'Sin Turno',
    iconType: 'syringe',
  },

  // 2. Especialidades Médicas y Profesionales
  {
    id: 'serv-neurologia',
    name: 'Neurología',
    category: 'especialidades',
    categoryLabel: 'Especialidades Médicas y Profesionales',
    professionals: ['Dr. López'],
    schedule: 'Días Jueves de 08:00 a 12:00 hs',
    days: 'Jueves',
    hours: '08:00 a 12:00 hs',
    turnInstructions: 'Días Jueves de 08:00 a 12:00 hs - Consultar turnos en mesa de entrada.',
    turnType: 'mesa-entrada',
    description: 'Consulta neurológica integral: diagnóstico y seguimiento de cefaleas crónicas, epilepsia, temblores, secuelas de ACV, neuropatías y afecciones del sistema nervioso.',
    location: 'Consultorio de Especialidades Médicas',
    requirements: ['Consultar turnos en mesa de entrada', 'DNI', 'Estudios neurológicos y de imágenes anteriores si dispone'],
    features: ['Evaluación neurológica clínica', 'Ajuste y prescripción de medicación específica', 'Seguimiento especializado'],
    badge: 'Jueves 08:00 a 12:00 hs',
    iconType: 'brain',
  },
  {
    id: 'serv-psicologia',
    name: 'Psicología',
    category: 'especialidades',
    categoryLabel: 'Especialidades Médicas y Profesionales',
    professionals: ['Lic. Ale', 'Lic. Serrano'],
    schedule: 'De lunes a viernes de 08:00 a 12:00 hs',
    days: 'De lunes a viernes',
    hours: '08:00 a 12:00 hs',
    turnInstructions: 'De lunes a viernes de 08:00 a 12:00 hs - Consultar turnos en mesa de entrada.',
    turnType: 'mesa-entrada',
    description: 'Atención psicológica clínica para niños, jóvenes y adultos. Espacio de escucha, contención en situaciones de crisis, duelos y problemáticas emocionales.',
    location: 'Consultorio de Salud Mental y Consejería',
    requirements: ['Consultar turnos en mesa de entrada', 'DNI'],
    features: ['Terapia individual y familiar', 'Abordaje de ansiedad y depresión', 'Acompañamiento en crisis vitales', 'Articulación con red de salud mental'],
    badge: 'Lunes a Viernes',
    iconType: 'smile',
  },
  {
    id: 'serv-nutricionista',
    name: 'Nutricionista',
    category: 'especialidades',
    categoryLabel: 'Especialidades Médicas y Profesionales',
    professionals: ['Lic. Escaño'],
    schedule: 'Martes a la mañana y jueves a la tarde',
    days: 'Martes y Jueves',
    hours: 'Martes: 08:00 a 12:00 hs | Jueves: 16:00 a 20:00 hs',
    turnInstructions: 'Martes a la mañana (08:00 a 12:00 hs) y jueves a la tarde - Consultar turnos en mesa de entrada.',
    turnType: 'mesa-entrada',
    description: 'Consejería y planes nutricionales personalizados para el manejo de diabetes, hipertensión arterial, sobrepeso, dislipemias y nutrición materno-infantil.',
    location: 'Consultorio de Nutrición',
    requirements: ['Consultar turnos en mesa de entrada', 'Análisis de laboratorio recientes si posee', 'DNI'],
    features: ['Planes de alimentación adaptados a la canasta familiar', 'Educación alimentaria para enfermedades crónicas', 'Seguimiento del peso y hábitos'],
    badge: 'Martes y Jueves',
    iconType: 'apple',
  },
  {
    id: 'serv-kinesiologia',
    name: 'Kinesiología',
    category: 'especialidades',
    categoryLabel: 'Especialidades Médicas y Profesionales',
    professionals: ['Lic. Martel (Mañana)', 'Lic. Vildoza (Tarde)'],
    schedule: 'Lunes a viernes por la mañana (Lic. Martel) y por la tarde (Lic. Vildoza)',
    days: 'Lunes a Viernes',
    hours: 'Mañana: 08:00 a 12:00 hs | Tarde: 16:00 a 20:00 hs',
    turnInstructions: 'Lic. Martel: Lunes a viernes por la mañana (08:00 a 12:00 hs). Lic. Vildoza: Lunes a viernes por la tarde - Requiere sacar turno.',
    turnType: 'turno-previo',
    description: 'Rehabilitación kinésica y fisioterapia para traumatismos, postquirúrgicos, dolores articulares, lumbalgias y recuperación de la movilidad funcional.',
    location: 'Pabellón de Kinesiología y Fisioterapia',
    requirements: ['Derivación médica con diagnóstico y cantidad de sesiones', 'Turno previo para el turno tarde', 'Ropa cómoda y DNI'],
    features: ['Gimnasio de rehabilitación motora', 'Fisioterapia con aparatología', 'Rehabilitación traumatológica y postural'],
    badge: 'Turno en Tarde',
    iconType: 'foot',
  },
  {
    id: 'serv-fonoaudiologia',
    name: 'Fonoaudiología',
    category: 'especialidades',
    categoryLabel: 'Especialidades Médicas y Profesionales',
    professionals: ['Lic. Sandes'],
    schedule: 'Lunes a viernes de 08:00 a 12:00 hs',
    days: 'Lunes a Viernes',
    hours: '08:00 a 12:00 hs',
    turnInstructions: 'Lunes a viernes de 08:00 a 12:00 hs - Consultar turnos en mesa de entrada.',
    turnType: 'mesa-entrada',
    description: 'Diagnóstico y tratamiento fonoaudiológico de trastornos del lenguaje, habla, voz, deglución y pesquisas auditivas para recién nacidos e infantes.',
    location: 'Consultorio Fonoaudiológico',
    requirements: ['Consultar turnos en mesa de entrada', 'Derivación pediátrica o médica si posee', 'DNI'],
    features: ['Pesquisas auditivas neonatales', 'Estimulación del lenguaje infantil', 'Terapia de deglución y fonación'],
    badge: 'Lunes a Viernes',
    iconType: 'volume',
  },
  {
    id: 'serv-cardiologia',
    name: 'Cardiología',
    category: 'especialidades',
    categoryLabel: 'Especialidades Médicas y Profesionales',
    professionals: ['Dra. Colombres'],
    schedule: 'Sábados a partir de las 11:00 hs',
    days: 'Sábados',
    hours: 'A partir de las 11:00 hs',
    turnInstructions: 'Sábados a partir de las 11:00 hs - Se anota los días jueves en mesa de entrada.',
    turnType: 'mesa-entrada',
    description: 'Evaluación cardiovascular integral, estratificación de riesgo coronario, control de cardiopatías, insuficiencia cardíaca y apto cardiovascular.',
    location: 'Consultorio de Cardiología',
    requirements: ['Se anota los días jueves en mesa de entrada', 'Llevar electrocardiogramas y estudios previos si posee', 'DNI'],
    features: ['Examen cardiológico completo', 'Aptitud física deportiva y prequirúrgica', 'Control de medicación cardiológica'],
    badge: 'Anotarse los Jueves',
    iconType: 'heart',
  },
  {
    id: 'serv-ginecologia',
    name: 'Ginecología',
    category: 'especialidades',
    categoryLabel: 'Especialidades Médicas y Profesionales',
    professionals: ['Dra. González'],
    schedule: 'Días Martes de 08:00 a 12:00 hs',
    days: 'Martes',
    hours: '08:00 a 12:00 hs',
    turnInstructions: 'Días Martes de 08:00 a 12:00 hs - Sacar turno el día lunes por el consultorio de obstetricia.',
    turnType: 'obstetricia',
    description: 'Atención ginecológica general, control periódico de salud de la mujer, prevención de patología cervical y mamaria, y consejería en anticoncepción.',
    location: 'Consultorio Ginecológico',
    requirements: ['Sacar turno el día lunes por el consultorio de obstetricia', 'Estudios ginecológicos anteriores (PAP o ecografías)', 'DNI'],
    features: ['Examen mamario y ginecológico', 'Colocación de implantes y DIU', 'Prevención y control integral'],
    badge: 'Turno Lunes en Obstetricia',
    iconType: 'female',
  },
  {
    id: 'serv-pediatria',
    name: 'Pediatría',
    category: 'especialidades',
    categoryLabel: 'Especialidades Médicas y Profesionales',
    professionals: ['Dr. Borgues'],
    schedule: 'Días Jueves de 08:00 a 12:00 hs',
    days: 'Jueves',
    hours: '08:00 a 12:00 hs',
    turnInstructions: 'Días Jueves de 08:00 a 12:00 hs - Por turnos en mesa de entrada.',
    turnType: 'mesa-entrada',
    description: 'Atención médica integral de la infancia y adolescencia: control del crecimiento y desarrollo infantil, diagnóstico y tratamiento de patologías pediátricas.',
    location: 'Consultorio de Pediatría',
    requirements: ['Por turnos en mesa de entrada', 'Libreta de salud infantil y carnet de vacunas', 'DNI del niño y adulto acompañante'],
    features: ['Control periódico del niño sano', 'Seguimiento de curvas de crecimiento', 'Manejo de enfermedades infantiles prevalentes'],
    badge: 'Jueves 08:00 a 12:00 hs',
    iconType: 'baby',
  },
  {
    id: 'serv-clinica-medica',
    name: 'Clínica Médica',
    category: 'especialidades',
    categoryLabel: 'Especialidades Médicas y Profesionales',
    professionals: [
      'Dra. Ortiz (Lunes, miércoles y viernes de 08:00 a 12:00 hs)',
      'Dr. Toledo (Miércoles de 08:00 a 12:00 hs)',
      'Dra. Rivera (Martes y jueves de 08:00 a 12:00 hs)',
      'Dr. Díaz (Lunes y jueves por la tarde)',
    ],
    schedule: 'Lunes a viernes en turnos de mañana (08:00 a 12:00 hs) y tarde',
    days: 'Lunes a Viernes',
    hours: 'Mañana: 08:00 a 12:00 hs | Tarde: 16:00 a 20:00 hs',
    turnInstructions: 'Por turnos en mesa de entrada. Dra. Ortiz: Lun, Mié y Vie / Dr. Toledo: Mié / Dra. Rivera: Mar y Jue / Dr. Díaz: Lun y Jue tarde.',
    turnType: 'mesa-entrada',
    description: 'Atención médica clínica y general del adulto. Diagnóstico, tratamiento y seguimiento continuo de enfermedades agudas y crónicas como hipertensión y diabetes.',
    location: 'Consultorios 1 y 2, Pabellón Central',
    requirements: ['Por turnos en mesa de entrada', 'DNI', 'Estudios médicos previos y medicación en curso'],
    features: ['Chequeo clínico general y periódico', 'Manejo de hipertensión y diabetes', 'Prescripción de recetas crónicas', 'Derivación coordinada'],
    badge: 'Atención Diaria',
    iconType: 'stethoscope',
  },
  {
    id: 'serv-traumatologia',
    name: 'Traumatología',
    category: 'especialidades',
    categoryLabel: 'Especialidades Médicas y Profesionales',
    professionals: ['Dr. Parrado'],
    schedule: 'Lunes y miércoles mañana y tarde',
    days: 'Lunes y Miércoles',
    hours: 'Mañana: 08:00 a 12:00 hs | Tarde: 16:00 a 20:00 hs',
    turnInstructions: 'Lunes y miércoles mañana y tarde - Sacar turno por mesa de entrada.',
    turnType: 'mesa-entrada',
    description: 'Diagnóstico y tratamiento de lesiones del sistema musculoesquelético: fracturas, esguinces, luxaciones, tendinopatías, sala de yesos e inmovilizaciones.',
    location: 'Consultorio de Traumatología y Sala de Yesos',
    requirements: ['Sacar turno por mesa de entrada', 'Llevar radiografías previas si ya fueron realizadas', 'DNI'],
    features: ['Evaluación clínica osteoarticular', 'Colocación y recambio de yesos o valvas', 'Indicación de kinesiología'],
    badge: 'Lunes y Miércoles',
    iconType: 'bone',
  },
  {
    id: 'serv-obstetricia',
    name: 'Obstetricia',
    category: 'especialidades',
    categoryLabel: 'Especialidades Médicas y Profesionales',
    professionals: ['Licenciadas Obstétricas y Equipo Materno'],
    schedule: 'Atención 24 hs continua | PAP: Mañana de 08:00 a 12:00 hs / Tarde de 17:00 a 20:00 hs',
    days: 'Todos los días (Atención 24 hs) / PAP: Lunes a Viernes',
    hours: '24 hs continua | PAP: 08:00 a 12:00 hs y 17:00 a 20:00 hs',
    turnInstructions: 'Atención 24 hs para urgencias obstétricas y partos. PAP: Mañana de 08:00 a 12:00 hs / Tarde de 17:00 a 20:00 hs.',
    turnType: '24hs',
    description: 'Atención integral del embarazo, trabajo de parto, parto humanizado y puerperio. Consultorio para controles prenatales y toma de muestras de Papanicolaou (PAP).',
    location: 'Maternidad y Consultorio Obstétrico',
    requirements: ['Atención directa para urgencias obstétricas', 'Para toma de PAP concurrir en los horarios establecidos', 'Carnet perinatal y DNI'],
    features: ['Guardia obstétrica 24 hs', 'Controles prenatales y monitoreo fetal', 'Toma de PAP en turnos mañana y tarde', 'Fomento de la lactancia materna'],
    badge: 'Atención 24 hs + PAP',
    iconType: 'female',
  },

  // 3. Diagnóstico y Estudios
  {
    id: 'serv-laboratorio',
    name: 'Laboratorio',
    category: 'diagnostico-estudios',
    categoryLabel: 'Diagnóstico y Estudios',
    professionals: [
      'Dra. Figueroa (Lunes a viernes a la mañana: 08:00 a 12:00 hs)',
      'Dra. Vives (Lunes a jueves a la tarde, Sábado a la mañana: 08:00 a 12:00 hs)',
    ],
    schedule: 'Lun a Vie mañana (Dra. Figueroa); Lun a Jue tarde y Sáb mañana (Dra. Vives)',
    days: 'Lunes a Sábados',
    hours: 'Mañana: 08:00 a 12:00 hs | Tarde: 16:00 a 20:00 hs',
    turnInstructions: 'Dra. Figueroa: Lunes a viernes a la mañana (consultar turnos en mesa de entrada). Dra. Vives: Lunes a jueves a la tarde, Sábado a la mañana (por orden de llegada).',
    turnType: 'orden-llegada',
    description: 'Estudios de química clínica, hematología completa, hepatograma, glucemia, lipidograma, orina completa y testeos serológicos (Chagas, Dengue, sífilis).',
    location: 'Laboratorio Central, Planta Baja',
    requirements: ['Orden médica de derivación', 'Ayuno según prescripción', 'Consultar turnos a la mañana / Por orden de llegada a la tarde y sábados', 'DNI'],
    features: ['Bioquímica automatizada', 'Determinaciones para programas de salud', 'Atención para urgencias de guardia 24hs', 'Entrega de informes'],
    badge: 'Mañana, Tarde y Sáb',
    iconType: 'microscope',
  },
  {
    id: 'serv-radiografias',
    name: 'Radiografías',
    category: 'diagnostico-estudios',
    categoryLabel: 'Diagnóstico y Estudios',
    professionals: ['Tec. Albornoz', 'Tec. Díaz', 'Tec. Moreno', 'Tec. Corbalán'],
    schedule: 'Lunes a domingos todo el día - Por orden de llegada',
    days: 'Lunes a Domingos',
    hours: 'Todo el día (24 horas)',
    turnInstructions: 'Lunes a domingos todo el día - Por orden de llegada.',
    turnType: 'orden-llegada',
    description: 'Servicio continuo de radiología digital para traumatología, tórax, columna, abdomen y urgencias las 24 horas del día.',
    location: 'Servicio de Diagnóstico por Imágenes, Pabellón A',
    requirements: ['Pedido médico de radiografía', 'DNI', 'Por orden de llegada'],
    features: ['Radiología digital directa de baja radiación', 'Guardia radiológica 24/7', 'Sin turno previo', 'Informes rápidos'],
    badge: '24 hs / Todos los días',
    iconType: 'radio',
  },
  {
    id: 'serv-ecografias',
    name: 'Ecografías',
    category: 'diagnostico-estudios',
    categoryLabel: 'Diagnóstico y Estudios',
    professionals: ['Dr. Reynoso'],
    schedule: 'Días lunes y miércoles de 08:00 a 12:00 hs',
    days: 'Lunes y Miércoles',
    hours: '08:00 a 12:00 hs',
    turnInstructions: 'Días lunes y miércoles de 08:00 a 12:00 hs - Sacar turno por mesa de entrada.',
    turnType: 'mesa-entrada',
    description: 'Ecografías obstétricas y de control prenatal, ecografía ginecológica, abdominal completa, renal, vesical y de partes blandas.',
    location: 'Gabinete de Ecografía, Pabellón de Imágenes',
    requirements: ['Sacar turno por mesa de entrada', 'Pedido médico con diagnóstico presuntivo', 'Preparación previa (ayuno o vejiga llena según estudio)', 'DNI'],
    features: ['Ecógrafo con doppler color', 'Seguimiento ecográfico del embarazo', 'Informes en el acto'],
    badge: 'Lunes y Miércoles',
    iconType: 'ultrasound',
  },
  {
    id: 'serv-electros',
    name: 'Electros (Electrocardiogramas)',
    category: 'diagnostico-estudios',
    categoryLabel: 'Diagnóstico y Estudios',
    professionals: ['Equipo Técnico de Cardiología'],
    schedule: 'Jueves y viernes a la mañana (08:00 a 12:00 hs)',
    days: 'Jueves y Viernes',
    hours: '08:00 a 12:00 hs',
    turnInstructions: 'Jueves y viernes a la mañana (08:00 a 12:00 hs) - Sacar turno por mesa de entrada.',
    turnType: 'mesa-entrada',
    description: 'Registro de trazado electrocardiográfico de reposo de 12 derivaciones para valoración cardiológica, riesgo quirúrgico y controles clínicos periódicos.',
    location: 'Gabinete de Electrocardiografía',
    requirements: ['Sacar turno por mesa de entrada', 'Pedido médico', 'DNI'],
    features: ['Electrocardiograma de 12 derivaciones', 'Aptitud física escolar y laboral', 'Trazado impreso en el momento'],
    badge: 'Jueves y Viernes',
    iconType: 'ecg',
  },
  {
    id: 'serv-odontologia',
    name: 'Odontología',
    category: 'diagnostico-estudios',
    categoryLabel: 'Diagnóstico y Estudios',
    professionals: ['Odontóloga Cueva Natalia'],
    schedule: 'Lunes y martes a la mañana y tardes; Jueves por la mañana',
    days: 'Lunes, Martes y Jueves',
    hours: 'Lun y Mar: Mañana (08:00 a 12:00 hs) y Tarde | Jue: Mañana (08:00 a 12:00 hs)',
    turnInstructions: 'Lunes y martes a la mañana y tardes; Jueves por la mañana. Consultar turnos en mesa de entrada.',
    turnType: 'mesa-entrada',
    description: 'Atención odontológica integral: operatoria dental, tartrectomía, arreglos estéticos, extracciones simples, prevención en salud bucal y urgencias odontológicas.',
    location: 'Consultorio Odontológico N° 4',
    requirements: ['Consultar turnos en mesa de entrada', 'DNI', 'Cepillado bucal previo'],
    features: ['Sillón odontológico moderno', 'Esterilización en autoclave', 'Programas escolares de salud bucal', 'Atención del dolor agudo'],
    badge: 'Mañana y Tarde',
    iconType: 'tooth',
  },

  // 4. Programas y Seguimiento Especializado
  {
    id: 'serv-prematuro',
    name: 'Consultorio de Seguimiento del Prematuro',
    category: 'programas-especializados',
    categoryLabel: 'Programas y Seguimiento Especializado',
    professionals: ['Equipo Interdisciplinario Pediátrico y Neonatal'],
    schedule: 'Lunes a viernes de 07:00 a 13:00 hs',
    days: 'Lunes a Viernes',
    hours: '07:00 a 13:00 hs',
    turnInstructions: 'Lunes a viernes de 07:00 a 13:00 hs - Consultar turnos en mesa de entrada.',
    turnType: 'mesa-entrada',
    description: 'Programa asistencial y de neurodesarrollo para recién nacidos prematuros y de alto riesgo neonatal, con controles pondoestaturales estrictos y acompañamiento a las familias.',
    location: 'Consultorio Materno-Infantil Especializado',
    requirements: ['Consultar turnos en mesa de entrada', 'Libreta de seguimiento del recién nacido de riesgo o epicrisis neonatal', 'DNI'],
    features: ['Control periódico del neurodesarrollo', 'Seguimiento oftalmológico y auditivo', 'Apoyo y consejería en lactancia materna', 'Contención integral'],
    badge: 'Programa Provincial',
    iconType: 'infant',
  },

  // Internación Hospitalaria General
  {
    id: 'serv-internacion',
    name: 'Internación Clínica y Pediátrica',
    category: 'emergencias-basicos',
    categoryLabel: 'Servicios de Emergencia e Internos Básicos',
    professionals: ['Médicos Clínicos, Pediatras y Enfermería de Sala'],
    schedule: 'Atención 24 hs continua. Visitas: 11:00 a 12:30 hs y 17:00 a 19:00 hs.',
    days: 'Todos los días',
    hours: '24 horas',
    turnInstructions: 'Ingreso derivado por indicación médica de guardia o consultorios.',
    turnType: '24hs',
    description: 'Salas de cuidados moderados para adultos y niños, con monitoreo clínico continuo, administración de medicación parenteral y pase médico de sala diario.',
    location: 'Primer Piso, Alas A y B',
    requirements: ['Ingreso por indicación médica de guardia o consultorios'],
    features: ['Camas articuladas', 'Oxigenoterapia central', 'Acompañamiento familiar en pediatría', 'Atención de enfermería 24h'],
    badge: 'Atención 24 hs',
    iconType: 'activity',
  },
];

export const detailedHospitalServices = hospitalServicesList;

export const capsList: CAPS[] = [
  {
    id: 'caps-la-invernada',
    name: 'CAPS “La Invernada”',
    locality: 'Ruta 38 km 203',
    distance: 'Área Operativa La Cocha',
    inCharge: 'Kollrich Florencia · Lic. Sebastián Escaño · Corbalán Magalí',
    schedule: 'Lunes a viernes de 7 a 19 hs',
    phone: '3865326335 / 38157421114 / 3865386950',
    services: [
      'Atención Médica: Kollrich Florencia (Lunes y Viernes de 8 a 12 hs)',
      'Enfermería: Disponible de 7 a 19 hs',
      'Nutricionista: Lic. Sebastián Escaño',
      'Odontología: Corbalán Magalí (Lunes, jueves y viernes de 8 a 12 hs)',
    ],
    professionals: [
      { role: 'Médico', name: 'Kollrich Florencia', schedule: 'Lunes y Viernes de 8 a 12 hs' },
      { role: 'Enfermería', name: 'Equipo de Enfermería', schedule: 'Disponible de 7 a 19 hs' },
      { role: 'Nutricionista', name: 'Lic. Sebastián Escaño' },
      { role: 'Odontología', name: 'Corbalán Magalí', schedule: 'Lunes, jueves y viernes de 8 a 12 hs' },
    ],
    agents: [
      { name: 'Macia Adriana', phone: '3865326335' },
      { name: 'Rivas Lorena', phone: '38157421114' },
      { name: 'Gambarte Natalia', phone: '3865386950' },
    ],
    description:
      'Centro de Atención Primaria de la Salud ubicado sobre Ruta 38 km 203, integrante de la red sanitaria del Área Operativa La Cocha. Brinda atención médica, enfermería continua de 7 a 19 hs, nutrición y odontología, articulando el trabajo territorial mediante sus Agentes Sociosanitarios.',
    accessNotes: 'Ubicación oficial: Ruta 38 km 203. Horario general de atención: Lunes a viernes de 7 a 19 hs.',
  },
  {
    id: 'caps-rumi-punco',
    name: 'CAPS “Rumi Punco”',
    locality: 'Juan Domingo Perón S/N',
    distance: 'Área Operativa La Cocha',
    inCharge: 'Rivera Florencia · Corbalán Magalí',
    schedule: 'Lunes a viernes de 7 a 19 hs',
    phone: '3865213689 / 3865349220',
    services: [
      'Atención Médica: Rivera Florencia (Lunes de 7 a 13 hs)',
      'Enfermería: Lunes a viernes de 7 a 13 hs',
      'Odontología: Corbalán Magalí (Cada 15 días, solo miércoles de 8 a 12 hs)',
    ],
    professionals: [
      { role: 'Médico', name: 'Rivera Florencia', schedule: 'Lunes de 7 a 13 hs' },
      { role: 'Enfermería', name: 'Equipo de Enfermería', schedule: 'Lunes a viernes de 7 a 13 hs' },
      { role: 'Odontología', name: 'Corbalán Magalí', schedule: 'Cada 15 días, solo miércoles de 8 a 12 hs' },
    ],
    agents: [
      { name: 'Saavedra Antonela', phone: '3865213689' },
      { name: 'Lobo Agustina', phone: '3865349220' },
    ],
    description:
      'Centro de Atención Primaria de la Salud situado en Juan Domingo Perón S/N dentro del Área Operativa La Cocha. Cuenta con atención médica, servicio de enfermería de lunes a viernes, odontología quincenal y cobertura comunitaria acompañada por sus Agentes Sociosanitarios.',
    accessNotes: 'Ubicación oficial: Juan Domingo Perón S/N. Horario general de atención: Lunes a viernes de 7 a 19 hs.',
  },
  {
    id: 'caps-cic-la-cocha',
    name: 'CIC (Centro Integrador Comunitario La Cocha)',
    locality: 'Avellaneda 100',
    distance: 'Área Operativa La Cocha',
    inCharge: 'Equipo Interdisciplinario del Área Operativa La Cocha',
    schedule: 'Lunes a viernes de 7 a 19 hs',
    phone: 'Consultas en sede Avellaneda 100 o Mesa de Entrada (03865) 498-122',
    services: [
      'Servicio médico',
      'Enfermería',
      'Obstetricia',
      'Nutrición',
      'Psicología',
    ],
    description:
      'El Centro Integrador Comunitario (CIC) de La Cocha, ubicado en Avellaneda 100, forma parte de la red asistencial del Área Operativa La Cocha y ofrece atención de lunes a viernes de 7 a 19 hs con servicio médico, enfermería, obstetricia, nutrición y psicología para toda la comunidad.',
    accessNotes: 'Ubicación oficial: Avellaneda 100. Horario general de atención: Lunes a viernes de 7 a 19 hs.',
  },
  {
    id: 'caps-huasa-pampa-norte',
    name: 'CAPS “Huasa Pampa Norte”',
    locality: 'Área Operativa La Cocha',
    distance: 'Red de Referencia Territorial',
    inCharge: 'Equipo de Atención Primaria · Área Operativa La Cocha',
    schedule: 'Consultar días y horarios en Mesa de Entrada del Hospital',
    phone: 'Mesa de Entrada Hospital: (03865) 498-122',
    services: ['Atención Primaria de la Salud en red territorial'],
    isReferenceOnly: true,
    description:
      'Apartado institucional y de referencia dentro de la red de Centros de Atención Primaria de la Salud del Área Operativa La Cocha. Articula cuidados sanitarios territoriales en coordinación directa con el Hospital Dr. Mario V. Stivala.',
    accessNotes: 'Para consultas sobre días de atención y prestaciones locales, comuníquese con Mesa de Entrada del Hospital Dr. Mario V. Stivala.',
  },
  {
    id: 'caps-puesto-los-perez',
    name: 'CAPS “Puesto Los Pérez”',
    locality: 'Área Operativa La Cocha',
    distance: 'Red de Referencia Territorial',
    inCharge: 'Equipo de Atención Primaria · Área Operativa La Cocha',
    schedule: 'Consultar días y horarios en Mesa de Entrada del Hospital',
    phone: 'Mesa de Entrada Hospital: (03865) 498-122',
    services: ['Atención Primaria de la Salud en red territorial'],
    isReferenceOnly: true,
    description:
      'Apartado institucional y de referencia dentro de la red de Centros de Atención Primaria de la Salud del Área Operativa La Cocha. Integra la cobertura rural y el acompañamiento comunitario en coordinación con el Hospital Dr. Mario V. Stivala.',
    accessNotes: 'Para consultas sobre días de atención y prestaciones locales, comuníquese con Mesa de Entrada del Hospital Dr. Mario V. Stivala.',
  },
  {
    id: 'caps-huasa-pampa-sud',
    name: 'CAPS “Huasa Pampa Sud”',
    locality: 'Área Operativa La Cocha',
    distance: 'Red de Referencia Territorial',
    inCharge: 'Equipo de Atención Primaria · Área Operativa La Cocha',
    schedule: 'Consultar días y horarios en Mesa de Entrada del Hospital',
    phone: 'Mesa de Entrada Hospital: (03865) 498-122',
    services: ['Atención Primaria de la Salud en red territorial'],
    isReferenceOnly: true,
    description:
      'Apartado institucional y de referencia dentro de la red de Centros de Atención Primaria de la Salud del Área Operativa La Cocha. Brinda presencia territorial de primer nivel en enlace permanente con el Hospital Dr. Mario V. Stivala.',
    accessNotes: 'Para consultas sobre días de atención y prestaciones locales, comuníquese con Mesa de Entrada del Hospital Dr. Mario V. Stivala.',
  },
  {
    id: 'caps-san-ignacio',
    name: 'CAPS “San Ignacio” - Los Pizarros',
    locality: 'Área Operativa La Cocha',
    distance: 'Red de Referencia Territorial',
    inCharge: 'Equipo de Atención Primaria · Área Operativa La Cocha',
    schedule: 'Consultar días y horarios en Mesa de Entrada del Hospital',
    phone: 'Mesa de Entrada Hospital: (03865) 498-122',
    services: ['Atención Primaria de la Salud en red territorial'],
    isReferenceOnly: true,
    description:
      'Apartado institucional y de referencia dentro de la red de Centros de Atención Primaria de la Salud del Área Operativa La Cocha. Referencia sanitaria territorial para la comunidad de San Ignacio y Los Pizarros en articulación con el Hospital Dr. Mario V. Stivala.',
    accessNotes: 'Para consultas sobre días de atención y prestaciones locales, comuníquese con Mesa de Entrada del Hospital Dr. Mario V. Stivala.',
  },
];

export const healthSectorsList: HealthSectorAgent[] = [
  {
    id: 'sector-1',
    sectorNumber: 'SECTOR 1',
    agentName: 'Exequiel Tejeda',
    contactPhone: '3865456228',
    avatarUrl: 'https://lh3.googleusercontent.com/d/1yORSEzH45b8com6QHJoFOb2cqw6GsqBJ=s600',
    avatarInitials: 'ET',
    avatarPlaceholderLabel: 'Espacio para foto de Exequiel',
    neighborhoods: [
      'Barrio Argentino',
      'Barrio Modelo',
      'Barrio Las Rosas',
      'Barrio 11 viviendas',
      'Barrio 12 viviendas',
      'Barrio San Ramon',
      'Barrio El Carmen',
      'El Centro',
    ],
    description:
      'Cobertura territorial integral en los barrios asignados al Sector 1, realizando visitas domiciliarias, seguimiento familiar, control de vacunación y articulación directa con el Hospital Dr. Mario V. Stivala.',
  },
  {
    id: 'sector-2',
    sectorNumber: 'SECTOR 2',
    agentName: 'Marcela Aragón',
    contactPhone: '3865509339',
    avatarUrl: 'https://lh3.googleusercontent.com/d/1lNPWfs0SaPUcEE4cr45W7ERKlrv5vVpk=s600',
    avatarInitials: 'MA',
    avatarPlaceholderLabel: 'Espacio para foto de Marcela',
    neighborhoods: [
      'Barrio Obrero',
      'Periferia del Complejo Municipal',
      'Barrio 40 viviendas',
      'El Centro',
    ],
    description:
      'Acompañamiento sociosanitario casa por casa para las familias del Sector 2, promoviendo el cuidado materno-infantil, la prevención de enfermedades y el enlace oportuno con los consultorios del hospital.',
  },
  {
    id: 'sector-3',
    sectorNumber: 'SECTOR 3',
    neighborhoods: [],
    isDivided: true,
    note: 'Sector dividido entre agentes',
    description:
      'El Sector 3 se encuentra actualmente dividido entre distintos agentes del equipo sociosanitario según la ubicación exacta de cada vivienda. Ante dudas sobre qué agente corresponde a su domicilio, comuníquese con los contactos de referencia del equipo o con Mesa de Entrada del hospital.',
  },
  {
    id: 'sector-4',
    sectorNumber: 'SECTOR 4',
    agentName: 'Soledad Espíndola',
    contactPhone: '3865612308',
    avatarUrl: '', // Asignar ruta de foto local (ej: '/assets/agentes/soledad-espindola.jpg') o URL pública
    avatarInitials: 'SE',
    avatarPlaceholderLabel: 'Espacio para foto de Soledad',
    neighborhoods: [
      'Barrio Chacarita',
      'Barrio Altos La Cocha',
      'Barrio San Cayetano',
      'Barrio Hipotecario',
      'Barrio Ampliación Hipotecario',
      'Barrio San Gabriel',
    ],
    description:
      'Seguimiento territorial cercano en los barrios del Sector 4, acompañando a niños, embarazadas, adultos mayores y pacientes con patologías crónicas mediante rondas domiciliarias periódicas.',
  },
  {
    id: 'sector-5',
    sectorNumber: 'SECTOR 5',
    agentName: 'Diego Carabajal',
    contactPhone: '3865218054',
    avatarUrl: 'https://lh3.googleusercontent.com/d/1SGMCJA-aqfzdg8JB4M-G9vWoN0ov_Sql=s600',
    avatarInitials: 'DC',
    avatarPlaceholderLabel: 'Espacio para foto de Diego',
    neighborhoods: [
      'Tramo Ruta 38',
      'Tramo Ruta 334',
      'Barrio La Hoja',
      'Barrio El Carmen',
      'Loteo El Paila',
      'Barrio El Matadero',
    ],
    description:
      'Atención comunitaria y relevamiento sanitario casa por casa en los corredores de Ruta 38, Ruta 334 y barrios del Sector 5, fortaleciendo la prevención y el acceso directo a la red de salud.',
  },
];

export const teamReferralContacts: TeamReferralContact[] = [
  {
    id: 'ref-maria-elisa-diaz',
    name: 'María Elisa Díaz',
    role: 'Contacto de referencia del equipo de Agentes Sociosanitarios',
    phone: '3865306212',
    avatarUrl: 'https://lh3.googleusercontent.com/d/1hsqXewcxEqX7t84VyBEcubrr6EVGRNgw=s600',
    avatarInitials: 'MD',
    avatarPlaceholderLabel: 'Espacio para foto de María Elisa',
    description:
      'Referente del equipo sociosanitario para consultas sobre cobertura territorial, orientación de sectores divididos y articulación con el Área de Atención Primaria del hospital.',
  },
  {
    id: 'ref-agostina-guillen',
    name: 'Agostina Guillén',
    role: 'Contacto de referencia del equipo de Agentes Sociosanitarios',
    phone: '3865350235',
    avatarUrl: 'https://lh3.googleusercontent.com/d/14Cc2jJnt_jMhYsyjAB_e6IrCFhZWybB4=s600',
    avatarInitials: 'AG',
    avatarPlaceholderLabel: 'Espacio para foto de Agostina',
    description:
      'Referente de coordinación comunitaria para acompañar a los vecinos de La Cocha en consultas sobre rondas domiciliarias, seguimiento familiar y derivaciones.',
  },
];

export const healthGuidesList: HealthGuide[] = [
  {
    id: 'guia-alacran',
    title: 'Picadura de Alacrán / Escorpión (Tityus trivittatus)',
    category: 'alacranismo',
    summary: 'El escorpión presente en nuestra zona tucumana puede provocar picaduras de gravedad, especialmente en niños pequeños y ancianos.',
    urgencyLevel: 'inmediato',
    alarmSigns: [
      'Dolor agudo e intenso en el sitio de la picadura (como una quemadura viva)',
      'Salivación excesiva (babeo) y sudoración profusa',
      'Vómitos reiterados y dolor abdominal intenso',
      'Palidez, taquicardia o temblores corporales',
      'Llanto inconsolable o somnolencia extrema en niños',
    ],
    whatToDo: [
      'Concurrir de inmediato a la Guardia del Hospital Dr. Mario V. Stivala (Av. San Martín s/n).',
      'Aplicar compresas con hielo o agua fría sobre la picadura para retardar la absorción del veneno.',
      'Si es posible capturar el alacrán en un frasco con cuidado (sin arriesgarse a otra picadura) para identificar la especie en el hospital.',
      'Mantener al paciente en reposo y tranquilo durante el traslado.',
    ],
    whatNotToDo: [
      'NO realizar torniquetes ni ligaduras apretadas en la extremidad.',
      'NO realizar cortes, tajos ni succionar el veneno con la boca.',
      'NO quemar la herida ni colocar remedios caseros como alcohol, kerosene, barro o cenizas.',
      'NO demorar la consulta esperando a ver si los síntomas pasan.',
    ],
  },
  {
    id: 'guia-pediatria-fiebre',
    title: 'Fiebre y Signos de Alarma en Niños',
    category: 'urgencias',
    summary: 'La fiebre es una respuesta natural del organismo, pero existen signos claros que indican cuándo se debe acudir inmediatamente a la guardia.',
    urgencyLevel: 'atencion-pronta',
    alarmSigns: [
      'Fiebre en bebés menores de 3 meses (cualquier temperatura rectal > 38°C)',
      'Dificultad respiratoria: respiración rápida, se le hunden las costillas (tiraje) o se le ensanchan las fosas nasales (aleteo)',
      'El niño no despierta con facilidad, está demasiado dormido o no responde a la voz',
      'Rechazo total de líquidos y pecho materno; más de 6 horas sin orinar',
      'Aparición de manchitas o puntitos rojos/morados en la piel que no desaparecen al estirar la piel',
      'Convulsiones o rigidez de nuca',
    ],
    whatToDo: [
      'Ofrecer líquidos frecuentemente (pecho materno si amamanta, agua en sorbos pequeños).',
      'Desabrigar al niño si tiene exceso de ropa en un ambiente templado y ventilado.',
      'Dar antitérmicos únicamente según la dosis en gotas o jarabe recetada por el pediatra según el peso.',
      'Llevar a la guardia si persiste la fiebre más de 48-72 hs o ante cualquiera de los signos de alarma.',
    ],
    whatNotToDo: [
      'NO dar aspirina a niños ni adolescentes.',
      'NO bañarlo con agua helada ni frotar la piel con alcohol (riesgo de intoxicación por piel).',
      'NO automedicar con antibióticos sin diagnóstico médico.',
    ],
  },
  {
    id: 'guia-deshidratacion',
    title: 'Diarrea, Vómitos y Deshidratación en el Hogar',
    category: 'domiciliario',
    summary: 'Prevención de la deshidratación aguda producida por gastroenteritis o golpes de calor en verano en la región.',
    urgencyLevel: 'atencion-pronta',
    alarmSigns: [
      'Ojos hundidos, llanto sin lágrimas y boca seca como pastosa',
      'Mollera (fontanela) hundida en bebés',
      'Más de 5 deposiciones líquidas abundantes en pocas horas o vómitos continuos que impiden tomar agua',
      'Presencia de sangre fresca o moco en la materia fecal',
      'Decaimiento extremo o confusión en adultos mayores',
    ],
    whatToDo: [
      'Preparar y administrar Sales de Rehidratación Oral (SRO) disponibles gratis en el hospital y los CAPS.',
      'Ofrecer líquidos con cucharita: 1 cucharadita cada 2 a 3 minutos para que el estómago la tolere.',
      'Continuar amamantando normalmente si es un lactante.',
      'Consumir alimentos astringentes y suaves: arroz blanco cocido, polenta, compota de manzana o zapallo hervido.',
    ],
    whatNotToDo: [
      'NO dar bebidas gaseosas azucaradas, jugos industriales ni energizantes.',
      'NO administrar medicamentos antidiarreicos (pastillas para cortar la diarrea) en niños sin orden médica.',
      'NO suspender la comida por completo.',
    ],
  },
  {
    id: 'guia-hipertension',
    title: 'Crisis Hipertensiva y Dolor de Pecho',
    category: 'urgencias',
    summary: 'Cuidado y detección de emergencias cardiovasculares en pacientes con presión arterial alta.',
    urgencyLevel: 'inmediato',
    alarmSigns: [
      'Presión arterial mayor a 180/110 mmHg con dolor de cabeza intenso o visión borrosa',
      'Dolor u opresión en el centro del pecho que se irradia hacia el brazo izquierdo, cuello o mandíbula',
      'Sensación repentina de falta de aire o ahogo',
      'Pérdida de fuerza o parálisis repentina en un lado de la cara, brazo o pierna; dificultad para hablar',
    ],
    whatToDo: [
      'Llamar de urgencia a la guardia del hospital (03865 498-120) o al 107.',
      'Sentar a la persona en posición semisentada en un sillón o cama, aflojar ropa ajustada.',
      'Mantener la calma, no dejar sola a la persona y tener a mano la medicación que toma habitualmente.',
    ],
    whatNotToDo: [
      'NO colocar pastillas bajo la lengua que no hayan sido indicadas expresamente para urgencias por su cardiólogo.',
      'NO obligar a caminar ni realizar esfuerzos físicos.',
      'NO demorar el traslado.',
    ],
  },
  {
    id: 'guia-respiratorio',
    title: 'Infecciones Respiratorias y Prevención de Monóxido',
    category: 'prevencion',
    summary: 'Manejo de bronquiolitis y resfríos en invierno, y uso seguro de braseros o estufas a leña comunes en zonas rurales.',
    urgencyLevel: 'cuidado-casa',
    alarmSigns: [
      'Silbido en el pecho (sibilancias) o agitación visible al respirar',
      'Dolor de cabeza matutino, mareos y náuseas tras dormir con brasero o estufa encendida (posible monóxido)',
      'Labios o uñas de color azulado o grisáceo (falta de oxígeno)',
    ],
    whatToDo: [
      'Dejar siempre una ventana abierta de al menos 5 cm para ventilación cruzada si se usa estufa a gas o leña.',
      'Retirar los braseros de carbón fuera de la habitación antes de acostarse a dormir.',
      'Lavarse frecuentemente las manos con agua y jabón.',
      'Completar la vacuna antigripal y antineumocócica en el vacunatorio del hospital.',
    ],
    whatNotToDo: [
      'NUNCA dormir con braseros o carbones encendidos dentro de piezas cerradas.',
      'NO fumar dentro de la vivienda cerca de niños o personas mayores.',
    ],
  },
];

export const healthProgramsList: HealthProgram[] = [
  {
    id: 'prog-dengue',
    title: 'Campaña Integral de Prevención del Dengue',
    area: 'Epidemiología y Salud Ambiental',
    description: 'Operativo conjunto entre el Hospital Stivala, agentes sanitarios y el municipio de La Cocha para eliminar reservorios de agua donde se cría el mosquito Aedes aegypti.',
    targetAudience: 'Toda la comunidad urbana de La Cocha y parajes rurales',
    activities: [
      'Descacharrado domiciliario barrio por barrio con camiones recolectores',
      'Control focal y colocación de larvicidas biológicos en pozos y aljibes',
      'Entrega de repelentes producidos por el Laboratorio Oficial SIPROSA',
      'Talleres informativos en escuelas y centros vecinales',
    ],
    schedule: 'Operativos de campo semanales según cronograma barrial',
    contact: 'Coordinación APS: (03865) 498-122 Int. 14',
  },
  {
    id: 'prog-chagas',
    title: 'Programa Provincial de Chagas y Vigilancia Entomológica',
    area: 'Atención Primaria y Zoonosis',
    description: 'Detección oportuna de la infección por Trypanosoma cruzi, tamizaje universal en mujeres embarazadas y niños, y control de la vinchuca en viviendas rurales.',
    targetAudience: 'Habitantes de zonas rurales, parajes, embarazadas y recién nacidos',
    activities: [
      'Análisis serológico gratuito en laboratorio del hospital y CAPS',
      'Rociado químico peridomiciliario y mejora de gallineros y corrales',
      'Recepción de vinchucas capturadas por vecinos para clasificación en frascos seguros',
      'Tratamiento antiparasitario gratuito garantizado para niños y jóvenes diagnosticados',
    ],
    schedule: 'Lunes a Viernes en Laboratorio y en cada visita de agente sanitario',
    contact: 'Laboratorio de Chagas Hospital Stivala',
  },
  {
    id: 'prog-materno',
    title: 'Programa Materno-Infantil y Primeros 1.000 Días',
    area: 'Obstetricia y Pediatría',
    description: 'Cuidado integral desde el inicio del embarazo hasta los 2 años de vida del niño, garantizando nutrición, controles médicos, ecografías y apoyo a la crianza.',
    targetAudience: 'Mujeres gestantes, puérperas y niños de 0 a 24 meses',
    activities: [
      'Mínimo 5 controles prenatales con laboratorio y ecografías trimestrales',
      'Entrega mensual de 2 kg de leche entera fortificada con hierro y zinc',
      'Curso de preparación integral para la maternidad y lactancia exclusiva',
      'Vacunación materna (triple bacteriana acelular, antigripal, sincicial respiratorio)',
    ],
    schedule: 'Lunes a Viernes en Consultorios 2 y 3',
    contact: 'Servicio de Obstetricia Hospital Dr. Stivala',
  },
  {
    id: 'prog-cronicos',
    title: 'Club de Salud: Control de Hipertensión y Diabetes',
    area: 'Medicina General y Nutrición',
    description: 'Espacio semanal de encuentro, caminata comunitaria, medición de glucemia y presión, y educación en hábitos para personas con enfermedades crónicas.',
    targetAudience: 'Adultos con hipertensión, diabetes, sobrepeso o factores de riesgo cardiovascular',
    activities: [
      'Caminatas saludables guiadas y gimnasia adaptada',
      'Taller de cocina baja en sodio con degustación',
      'Revisión periódica del fondo de ojo y cuidado del pie diabético',
      'Control de recetas y entrega programada de medicación en el CAPS',
    ],
    schedule: 'Miércoles y Viernes de 08:30 a 10:00 hs',
    contact: 'Gimnasio del Hospital y SUM CAPS La Invernada',
  },
];

export const diseasesList: DiseaseInfo[] = [
  {
    id: 'dis-hipertension',
    name: 'Hipertensión Arterial (Presión Alta)',
    definition: 'Es la elevación sostenida de la presión arterial por encima de 140/90 mmHg. Con frecuencia se la conoce como el "asesino silencioso" porque no genera dolor ni síntomas tempranos.',
    symptoms: [
      'En la mayoría de los casos no da ningún síntoma',
      'En cifras muy altas: dolor de cabeza en la nuca, zumbido en los oídos, mareos, visión con luces o puntitos',
    ],
    treatment: 'Adopción de un plan de alimentación bajo en sal, actividad física diaria de al menos 30 minutos y toma diaria e ininterrumpida de los medicamentos prescritos (enalapril, losartán, amlodipina, etc.).',
    prevention: [
      'Quitar el salero de la mesa familiar',
      'Caminar a paso ligero 30 minutos por día',
      'Evitar el tabaco y moderar el consumo de alcohol',
      'Controlarse la presión arterial gratis al menos una vez al mes en el hospital o CAPS',
    ],
    localAssistance: 'Control disponible todos los días en enfermería de guardia, consultorios externos y en los 7 CAPS del departamento.',
  },
  {
    id: 'dis-diabetes',
    name: 'Diabetes Mellitus Tipo 2',
    definition: 'Trastorno metabólico crónico en el que el cuerpo no produce suficiente insulina o no la utiliza con eficacia, generando acumulación de glucosa (azúcar) en sangre.',
    symptoms: [
      'Mucha sed y necesidad constante de tomar agua (polidipsia)',
      'Ganas frecuentes de orinar, incluso por la noche (poliuria)',
      'Hambre constante y pérdida de peso inexplicable',
      'Cansancio continuo, visión borrosa o heridas que tardan mucho en cicatrizar',
    ],
    treatment: 'Plan nutricional rico en fibras y vegetales, ejercicio aeróbico regular, medicación oral (metformina) o insulina según prescripción médica, y control del pie diabético.',
    prevention: [
      'Mantener un peso saludable y activo',
      'Reemplazar bebidas azucaradas por agua segura',
      'Aumentar el consumo de legumbres, ensaladas y frutas frescas',
    ],
    localAssistance: 'Programa Remediar y Procordia en Farmacia del Hospital con entrega de tiras reactivas e insulina gratuita.',
  },
  {
    id: 'dis-bronquiolitis',
    name: 'Bronquiolitis Infantil y Asma',
    definition: 'Infección viral de las vías aéreas más pequeñas (bronquiolos) en lactantes, y procesos inflamatorios alérgicos o asmáticos en niños mayores.',
    symptoms: [
      'Comienza como un resfrío común con mocos y tos leve',
      'A los 2-3 días aparece respiración rápida, hundimiento del pecho y silbidos',
      'Dificultad para amamantarse o dormir',
    ],
    treatment: 'Manejo con aerocámara y salbutamol bajo prescripción médica, buena hidratación, posición semisentada y control continuo de signos vitales en el hospital.',
    prevention: [
      'Lactancia materna exclusiva durante los primeros 6 meses',
      'Evitar el humo de cigarrillo en toda la vivienda',
      'Vacunación completa al día (vacuna contra el virus sincicial respiratorio en embarazadas)',
    ],
    localAssistance: 'Sala de Abreviada de Infecciones Respiratorias Agudas Bajas (IRAB) en el Hospital Dr. Mario V. Stivala.',
  },
];

export const contraceptiveMethodsList: ContraceptiveMethod[] = [
  {
    id: 'met-implante',
    name: 'Implante Subdérmico ("Chip")',
    type: 'Hormonal de Larga Duración (LARC)',
    description: 'Varilla pequeña y flexible que se coloca debajo de la piel del brazo con anestesia local. Libera hormonas de manera constante impidiendo la ovulación.',
    duration: '3 años de protección continua',
    effectiveness: 'Más del 99% de efectividad',
    freeSupply: true,
    howToAccess: 'Colocación gratuita en Consultorio de Tocoginecología los días Martes y Jueves. Requiere consejería previa.',
  },
  {
    id: 'met-diu',
    name: 'Dispositivo Intrauterino (DIU de Cobre)',
    type: 'Intrauterino no hormonal',
    description: 'Pequeño dispositivo de plástico con filamento de cobre que se coloca dentro del útero por un médico o licenciada obstétrica. No interfiere con la lactancia.',
    duration: 'Hasta 10 años de protección',
    effectiveness: 'Más del 99% de efectividad',
    freeSupply: true,
    howToAccess: 'Colocación en consultorio ginecológico con turno previo y ecografía ginecológica.',
  },
  {
    id: 'met-pastillas',
    name: 'Anticonceptivos Orales (Pastillas combinadas y progestágenos)',
    type: 'Hormonal oral diario',
    description: 'Comprimidos que se toman uno por día a la misma hora. Disponibles tanto para mujeres que amamantan (solo progestágeno) como combinadas.',
    duration: 'Uso diario y continuo por ciclos de 28 días',
    effectiveness: '91% a 99% según la constancia de toma',
    freeSupply: true,
    howToAccess: 'Retiro mensual en Farmacia del Hospital o en cualquier CAPS con receta o carnet de programa.',
  },
  {
    id: 'met-inyectable',
    name: 'Anticonceptivos Inyectables (Mensual y Trimestral)',
    type: 'Hormonal inyectable',
    description: 'Inyección intramuscular aplicada periódicamente (cada 30 o 90 días). Muy práctica para quienes tienen dificultad para recordar la pastilla diaria.',
    duration: '1 mes o 3 meses por dosis',
    effectiveness: 'Más del 97% de efectividad',
    freeSupply: true,
    howToAccess: 'Aplicación gratuita en enfermería del hospital y en todos los CAPS con indicación médica.',
  },
  {
    id: 'met-preservativo',
    name: 'Preservativo Masculino y Femenino',
    type: 'Método de Barrera y Doble Protección',
    description: 'El único método que protege simultáneamente contra embarazos no planificados y contra Infecciones de Transmisión Sexual (ITS) como VIH, Sífilis y Hepatitis B.',
    duration: 'De un solo uso por cada relación sexual',
    effectiveness: '85% a 98% con uso correcto y consistente',
    freeSupply: true,
    howToAccess: 'Dispensadores de acceso libre y gratuito en el hall central del hospital, baños, guardia y en todos los CAPS. No requiere receta ni turno.',
  },
];

export const homeCareGuides19: HomeCareGuide19[] = [
  {
    id: 1,
    title: 'GRIPE Y RESFRÍOS (Síndrome Gripal)',
    emoji: '🤒',
    visualSuggestion: 'Una persona en cama con un termómetro y una taza de té.',
    careHeading: '¿Qué hacer en casa?',
    careItems: [
      'Tome mucho líquido (agua, té, mate cocido).',
      'Descanse y ventile la casa abriendo ventanas un rato cada día.',
      'Tome solo la medicación para la fiebre que le dio el médico (Paracetamol o Ibuprofeno). ¡No tome antibióticos por su cuenta!',
      'Use barbijo en caso de contacto con muchas personas o con adultos mayores y niños pequeños para evitar el contagio.',
    ],
    urgentHeading: 'VUELVA URGENTE A LA GUARDIA SI:',
    urgentItems: [
      'Siente falta de aire o se agita al caminar.',
      'Tiene dolor fuerte en el pecho.',
      'La fiebre es muy alta y no baja después de 2 días de tomar la medicación.',
    ],
    colorKey: 'blue',
  },
  {
    id: 2,
    title: 'ASMA O FALTA DE AIRE',
    emoji: '🫁',
    visualSuggestion: 'Unos pulmones o alguien usando un puff/aerosol.',
    careHeading: '¿Qué hacer en casa?',
    careItems: [
      'Use el aerosol (puff) exactamente como le indicó el médico.',
      'Mantenga la calma, siéntese derecho y respire lento.',
      'Aleje a la persona del humo (leña, braseros, cigarrillo) y del polvo.',
    ],
    urgentHeading: 'VUELVA URGENTE A LA GUARDIA SI:',
    urgentItems: [
      'El pecho le silba mucho y el puff "de rescate" no le hace efecto.',
      'A la persona se le hunden las costillas o el cuello al intentar respirar.',
      'Los labios o las puntas de los dedos se ponen de color azul o morado.',
      'No puede hablar de corrido porque le falta el aire.',
    ],
    colorKey: 'teal',
  },
  {
    id: 3,
    title: 'DIARREA Y DESHIDRATACIÓN',
    emoji: '💧',
    visualSuggestion: 'Una botella de agua y un vaso.',
    careHeading: '¿Qué hacer en casa?',
    careItems: [
      'Lo más importante es reponer el líquido que se pierde. Tome agua hervida o segura de a pequeños sorbos, muchas veces al día.',
      'Puede preparar suero casero o tomar el que le dieron en el hospital.',
      'Coma liviano: arroz blanco, polenta, fideos, manzana rallada y verduras hervidas. Nada de frituras ni grasas.',
    ],
    urgentHeading: 'VUELVA URGENTE A LA GUARDIA SI:',
    urgentItems: [
      'Hace caca con sangre o muy negra.',
      'Vomita todo lo que toma y no retiene ni el agua.',
      'En niños o abuelos: Si tienen los ojos hundidos, la boca muy seca, lloran sin lágrimas, no hacen pis en todo el día o están demasiado dormidos y cuesta despertarlos.',
    ],
    colorKey: 'sky',
  },
  {
    id: 4,
    title: 'DOLORES MUSCULARES O DE ESPALDA',
    emoji: '🤕',
    visualSuggestion: 'Una persona tocándose la cintura o la espalda.',
    careHeading: '¿Qué hacer en casa?',
    careItems: [
      'Haga reposo de esfuerzos físicos pesados (levantar baldes, trabajar la tierra).',
      'Póngase paños tibios o una bolsita de agua caliente en la zona del dolor por 15 minutos, 3 veces al día.',
      'Tome el analgésico recetado.',
    ],
    urgentHeading: 'VUELVA URGENTE A LA GUARDIA SI:',
    urgentItems: [
      'El dolor fue por un golpe fuerte o caída.',
      'Pierde la fuerza en una pierna o brazo.',
      'Siente hormigueo, adormecimiento, o no puede aguantar las ganas de orinar.',
    ],
    colorKey: 'amber',
  },
  {
    id: 5,
    title: 'ALIMENTACIÓN SANA (Para Diabetes y Sobrepeso)',
    emoji: '🍽️',
    visualSuggestion: 'Un plato dividido en tres partes.',
    careHeading: '¿Cómo armar su plato para cuidar el azúcar y el peso?',
    careItems: [
      '🥬 La mitad del plato: Verduras (acelga, zapallo, lechuga, tomate). ¡Mientras más colores, mejor!',
      '🍗 Un cuarto del plato: Carne (pollo sin piel, huevo, carne de vaca sin grasa).',
      '🍚 El otro cuarto: Arroz, fideos, papa, batata o lentejas. (¡Solo esta porción pequeña, no el plato entero!).',
      '💧 Bebida: Agua. Evite las gaseosas y los jugos de sobre (tienen muchísima azúcar oculta).',
      'Caminata: Intente caminar 30 minutos todos los días.',
    ],
    colorKey: 'emerald',
  },
  {
    id: 6,
    title: '¿CÓMO HACER BIEN LAS NEBULIZACIONES?',
    emoji: '💨',
    visualSuggestion: 'Una mascarilla de nebulizar.',
    careHeading: 'Pasos:',
    careItems: [
      'El paciente debe estar bien sentado, nunca acostado.',
      'Ponga en el vasito solamente las gotas de medicación y la cantidad de solución fisiológica que anotó el médico. No invente medidas.',
      'La máscara debe cubrir bien la nariz y la boca.',
      'Respire normal, abriendo un poco la boca hasta que se termine el líquido (suele durar unos 10 minutos).',
      'Lave bien el vasito y la máscara con agua tibia después de usarlo para que no junte hongos.',
    ],
    colorKey: 'indigo',
  },
  {
    id: 7,
    title: 'BAÑOS DE ASIENTO (Para molestias por Hemorroides)',
    emoji: '🛁',
    visualSuggestion: 'Una tina o palangana pequeña.',
    careHeading: 'Pasos:',
    careItems: [
      'Consiga una palangana limpia, exclusiva para esto.',
      'Llene con agua tibia (ni muy fría, ni hirviendo).',
      'No agregue yuyos, sal, ni jabón a menos que el médico se lo indique, ya que pueden irritar más la zona.',
      'Siéntese en el agua durante 10 a 15 minutos.',
      'Al terminar, séquese apoyando una toalla limpia suavemente, sin frotar ni raspar.',
    ],
    colorKey: 'violet',
  },
  {
    id: 8,
    title: 'PICADURAS DE ALACRÁN O ARAÑA',
    emoji: '🦂',
    visualSuggestion: 'Un alacrán tachado.',
    careHeading: '¿Qué hacer en el momento?',
    careItems: [
      'Ponga hielo en la zona de la picadura para calmar el dolor.',
      'Si puede, y sin ponerse en peligro, atrape al bicho en un frasco o sáquele una foto para mostrarlo en el hospital.',
    ],
    urgentHeading: 'VUELVA URGENTE A LA GUARDIA (Especialmente si es un niño):',
    urgentItems: [
      'Inmediatamente después de la picadura de un alacrán.',
      'Si empieza a transpirar mucho, vomitar, le duele la panza o siente taquicardia (el corazón late muy rápido).',
      'Si la zona de la picadura se pone muy negra o con una ampolla grande.',
    ],
    colorKey: 'rose',
  },
  {
    id: 9,
    title: 'DENGUE',
    emoji: '🦟',
    visualSuggestion: 'Un mosquito.',
    careHeading: '¿Qué hacer en casa?',
    careItems: [
      'Haga reposo y tome mucha agua.',
      'Para la fiebre y el dolor, tome SÓLO Paracetamol.',
      'PROHIBIDO tomar Ibuprofeno, Aspirina, Diclofenac o inyectables (pueden causar hemorragias).',
      'Use repelente y espirales para no contagiar a su familia.',
    ],
    urgentHeading: 'VUELVA URGENTE A LA GUARDIA SI TIENE:',
    urgentItems: [
      'Dolor de panza muy fuerte y continuo.',
      'Sangrado en las encías, nariz, o manchas rojas en la piel.',
      'Vómitos que no paran.',
      'Mucho sueño, mareos al pararse, o si se siente muy débil.',
    ],
    colorKey: 'orange',
  },
  {
    id: 10,
    title: 'HONGOS EN LOS PIES Y UÑAS',
    emoji: '👣',
    visualSuggestion: 'Unos pies.',
    careHeading: '¿Qué hacer en casa?',
    careItems: [
      'Lave bien sus pies y séquelos perfectamente, sobre todo entre los dedos (puede usar un trapito seco o papel).',
      'Cambie sus medias todos los días (use de algodón).',
      'Si usa botas de goma para trabajar, déjelas al sol y al aire libre cuando se las saque.',
      'Use la crema para hongos (antimicótico) que le recetó el médico todos los días, aunque ya no pique, hasta terminar el tratamiento.',
    ],
    urgentHeading: 'VUELVA A LA GUARDIA SI:',
    urgentItems: [
      'El pie se pone muy rojo, caliente, hinchado y duele mucho.',
      'Sale pus o tiene fiebre (puede ser una infección que necesite antibióticos).',
    ],
    colorKey: 'green',
  },
  {
    id: 11,
    title: 'INTOXICACIÓN POR HUMO O GAS (Monóxido de Carbono)',
    emoji: '🔥',
    visualSuggestion: 'Fuego o brasero cruzado.',
    careHeading: '¿Qué hacer en casa?',
    careItems: [
      'PREVENCIÓN: Nunca duerma con braseros, estufas a leña o el horno prendido adentro de la habitación. Siempre deje una ventana un poco abierta.',
      'Si alguien se marea cerca de un brasero o estufa, sáquelo urgente al aire libre y abra todas las puertas y ventanas.',
    ],
    urgentHeading: 'VUELVA URGENTE A LA GUARDIA SI LA PERSONA:',
    urgentItems: [
      'Se desmaya o le cuesta despertarse.',
      'Tiene dolor de cabeza muy fuerte, mareos y vómitos.',
      'Respira rápido o le duele el pecho.',
    ],
    colorKey: 'blue',
  },
  {
    id: 12,
    title: 'HIPOTERMIA (Enfriamiento grave del cuerpo)',
    emoji: '🥶',
    visualSuggestion: 'Persona abrigada o termómetro bajo.',
    careHeading: '¿Qué hacer en casa?',
    careItems: [
      'Si la persona se mojó, quítele la ropa húmeda de inmediato.',
      'Abríguela con mantas secas y calientes (cubra también la cabeza y el cuello).',
      'Dele bebidas dulces y calientes (té, mate cocido). NO le dé alcohol.',
    ],
    urgentHeading: 'VUELVA URGENTE A LA GUARDIA SI:',
    urgentItems: [
      'La persona está muy confundida o habla raro.',
      'Deja de temblar pero sigue helada.',
      'Tiene los labios o los dedos azules.',
    ],
    colorKey: 'sky',
  },
  {
    id: 13,
    title: 'INUNDACIONES Y RIESGO DE ELECTROCUCIÓN',
    emoji: '⚡',
    visualSuggestion: 'Rayo y lluvia.',
    careHeading: '¿Qué hacer en casa?',
    careItems: [
      'Si entra agua a la casa, corte la llave general de luz (térmica).',
      'No toque cables, enchufes ni electrodomésticos (heladera, ventilador) si está descalzo o si el piso está mojado.',
      'Use botas de goma si tiene que caminar por el agua.',
      'Si alguien se electrocuta: ¡NO LO TOQUE con las manos desnudas! Corte la luz o empújelo con un palo de madera bien seco (nunca de metal).',
    ],
    urgentHeading: 'VUELVA URGENTE A LA GUARDIA SI:',
    urgentItems: [
      'La persona que recibió la descarga eléctrica se desmaya, está confundida, tiene quemaduras en la piel o siente que el corazón le late raro.',
    ],
    colorKey: 'amber',
  },
  {
    id: 14,
    title: 'QUEMADURAS LEVES',
    emoji: '💧',
    visualSuggestion: 'Fuego y una gota de agua.',
    careHeading: '¿Qué hacer en casa?',
    careItems: [
      'Ponga la zona quemada bajo el chorro de agua fría de la canilla por 10 a 15 minutos (eso calma el dolor y frena el daño).',
      'Cubra la herida con un paño limpio y seco.',
      'PROHIBIDO: No ponga pasta frita, dentífrico, aceite, ni tomate. No reviente las ampollas.',
    ],
    urgentHeading: 'VUELVA URGENTE A LA GUARDIA SI:',
    urgentItems: [
      'La quemadura es en la cara, manos, pies o partes íntimas.',
      'Es una quemadura muy grande.',
      'Si la piel queda de color blanco ceniza o negra y no duele (quemadura profunda).',
      'Si días después sale pus, huele mal o da fiebre.',
    ],
    colorKey: 'rose',
  },
  {
    id: 15,
    title: 'ALERGIAS Y RONCHAS',
    emoji: '🤧',
    visualSuggestion: 'Una persona estornudando o una roncha.',
    careHeading: '¿Qué hacer en casa?',
    careItems: [
      'Si le salieron ronchas por tocar una planta, un bicho o algo que comió, lave la zona con agua fría y jabón blanco.',
      'No se rasque fuerte para no lastimarse y evitar infecciones.',
      'Tome el antialérgico solo si se lo recetó el médico.',
    ],
    urgentHeading: 'VUELVA URGENTE A LA GUARDIA SI:',
    urgentItems: [
      'Se le hinchan los labios, la lengua o los ojos.',
      'Siente que se le cierra la garganta o le falta el aire.',
      'Se marea mucho o se desmaya.',
    ],
    colorKey: 'violet',
  },
  {
    id: 16,
    title: 'GOLPE DE CALOR',
    emoji: '☀️',
    visualSuggestion: 'Sol y alguien transpirando.',
    careHeading: '¿Qué hacer en casa?',
    careItems: [
      'Lleve a la persona a un lugar fresco y a la sombra.',
      'Aflójele la ropa y póngale paños de agua fría en la frente, cuello y axilas.',
      'Dele de tomar agua fresca de a tragos pequeños.',
    ],
    urgentHeading: 'VUELVA URGENTE A LA GUARDIA SI:',
    urgentItems: [
      'La piel está muy caliente, roja y seca (dejó de transpirar).',
      'Tiene fiebre muy alta, vómitos, se desmaya o tiene convulsiones.',
    ],
    colorKey: 'orange',
  },
  {
    id: 17,
    title: 'EMPACHO / TRANSGRESIONES ALIMENTARIAS (Atracones)',
    emoji: '🤢',
    visualSuggestion: 'Un plato de comida tachado o alguien con dolor de panza.',
    careHeading: '¿Qué hacer en casa?',
    careItems: [
      'Coma muy liviano: arroz blanco, verduras hervidas y carne sin grasa.',
      'Tome té de manzanilla o boldo. Manténgase hidratado tomando agua de a poco.',
      'Haga reposo. No tome pastillas para cortar el vómito ni la diarrea por su cuenta (el cuerpo necesita limpiar lo que le hizo mal).',
    ],
    urgentHeading: 'VUELVA URGENTE A LA GUARDIA SI:',
    urgentItems: [
      'El dolor de panza es insoportable y no lo deja moverse.',
      'Vomita con sangre o hace caca negra.',
      'Tiene fiebre alta.',
    ],
    colorKey: 'emerald',
  },
  {
    id: 18,
    title: 'VAHO (Baños de vapor para la congestión)',
    emoji: '♨️',
    visualSuggestion: 'Una olla humeante.',
    careHeading: '¿Qué hacer en casa?',
    careItems: [
      'Si el médico se lo permitió para aflojar los mocos: hierva agua, sáquela del fuego y póngala en una mesa firme.',
      'Cúbrase la cabeza con una toalla y respire el vapor a una distancia prudente para no quemarse.',
      'CUIDADO: NO se recomienda hacer vahos con niños pequeños por el altísimo riesgo de que vuelquen la olla y se quemen gravemente.',
    ],
    urgentHeading: 'VUELVA URGENTE A LA GUARDIA SI:',
    urgentItems: [
      'El vapor le provoca ataque de tos, le silba el pecho o le falta el aire.',
      'Si se produce una quemadura con el agua caliente.',
    ],
    colorKey: 'indigo',
  },
  {
    id: 19,
    title: '¿CÓMO POTABILIZAR EL AGUA? (Para evitar diarreas y parásitos)',
    emoji: '🚰',
    visualSuggestion: 'Una gota de agua y lavandina.',
    careHeading: 'Si no tiene agua de red segura, puede hacerla potable de dos maneras:',
    careItems: [
      '1. Hirviendo: Hierva el agua a fuego fuerte durante 3 minutos. Déjela enfriar tapada.',
      '2. Con Lavandina: Agregue 2 gotas de lavandina común (la que NO tiene perfume ni aditivos) por cada 1 litro de agua. Revuelva y espere 30 minutos antes de tomarla.',
    ],
    extraTip:
      'Consejo: Guarde el agua limpia en baldes o botellas con tapa, bien lavados, para que no entren mosquitos ni basura.',
    colorKey: 'teal',
  },
];

export const preguntasFrecuentesSSR: FAQItemSSR[] = [
  {
    id: 1,
    pregunta: '¿Qué son los métodos anticonceptivos?',
    respuesta: 'Son opciones seguras para evitar un embarazo que no estás buscando en este momento. Existen muchos tipos: pastillas, inyecciones, el "chip" (implante), el DIU, preservativos (forros), entre otros. Cada persona puede elegir el que mejor se adapte a su cuerpo, estilo de vida y momento personal.',
    categoria: 'Anticonceptivos',
    tags: ['anticonceptivos', 'embarazo', 'metodos', 'pastillas', 'chip', 'diu', 'preservativo', 'opciones'],
    destacada: true,
  },
  {
    id: 2,
    pregunta: '¿Dónde los consigo y cuánto cuestan?',
    respuesta: 'Son totalmente GRATUITOS. Podés pedirlos en el Hospital Dr. Mario Víctor Stivala (en farmacia, consultorio de obstetricia o enfermería) y en las salitas (CAPS) de La Cocha. Por la Ley Nacional 25.673 de Salud Sexual y Procreación Responsable, el Estado garantiza que no tengas que pagar absolutamente nada ni tener obra social.',
    categoria: 'Anticonceptivos',
    tags: ['gratis', 'donde conseguir', 'costo', 'hospital stivala', 'caps', 'la cocha', 'ley 25673', 'obra social'],
    destacada: true,
  },
  {
    id: 3,
    pregunta: 'Soy adolescente, ¿necesito ir con mi mamá o papá para pedir anticonceptivos?',
    respuesta: '¡NO! Según el Código Civil y Comercial de la Nación y la legislación sanitaria vigente, a partir de los 13 años tenés pleno derecho a recibir información confidencial, asesoramiento y métodos anticonceptivos reversibles (pastillas, preservativos, inyectables, implante) de forma autónoma, sin necesidad de ir con un adulto ni pedir permiso ni autorización a tus padres.',
    categoria: 'Derechos y Adolescencia',
    tags: ['adolescente', 'menores', '13 años', 'padres', 'permiso', 'autonomia', 'confidencialidad', 'ley'],
    destacada: true,
  },
  {
    id: 4,
    pregunta: '¿Cuál es el "mejor" método para mí?',
    respuesta: 'No hay un único método ideal para todo el mundo; el "mejor" es aquel que mejor se adapte a tu estilo de vida, tus rutinas, tus planes a futuro y tu organismo. En el Hospital Stivala te asesoramos en una consulta personalizada para ayudarte a elegir el método con el que te sientas más cómoda/o y segura/o.',
    categoria: 'Anticonceptivos',
    tags: ['mejor metodo', 'eleccion', 'consulta', 'obstetricia', 'personalizado', 'seguridad'],
  },
  {
    id: 5,
    pregunta: '¿Es verdad que las pastillas engordan o me dejan estéril?',
    respuesta: '¡Es un mito totalmente falso! Las pastillas anticonceptivas modernas contienen dosis hormonales mínimas que no provocan acumulación de grasa ni causan infertilidad o esterilidad. Al suspenderlas, la fertilidad natural se recupera normalmente. Algunas personas pueden experimentar una leve y pasajera retención de líquidos durante los primeros meses mientras el cuerpo se acostumbra.',
    categoria: 'Mitos y Dudas',
    tags: ['engordar', 'esteril', 'peso', 'fertilidad', 'mito', 'hormonas', 'pastillas'],
  },
  {
    id: 6,
    pregunta: '¿Qué pasa si me olvido de tomar mi pastilla un día?',
    respuesta: 'Tomala apenas te des cuenta, incluso si tenés que tomar dos pastillas juntas en el mismo día. Si pasaron más de 12 horas desde tu horario habitual, la eficacia anticonceptiva puede disminuir: continuá tomando las siguientes según el horario de siempre, pero utilizá preservativo en todas las relaciones sexuales durante los siguientes 7 días consecutivos.',
    categoria: 'Anticonceptivos',
    tags: ['olvido pastilla', 'que hacer', 'horario', 'blister', 'preservativo 7 dias'],
  },
  {
    id: 7,
    pregunta: '¿Qué es la "pastilla del día después"?',
    respuesta: 'Es un recurso de emergencia para situaciones imprevistas: rotura o salida del preservativo, relación sexual sin protección o ante una situación de violencia sexual. Debe tomarse lo antes posible (idealmente en las primeras 24 horas y hasta un máximo de 120 horas). No es abortiva: actúa impidiendo o postergando la ovulación. Es 100% gratuita y está disponible en la guardia de 24 hs del Hospital Stivala.',
    categoria: 'Anticonceptivos',
    tags: ['pastilla del dia despues', 'emergencia', 'rotura preservativo', 'guardia 24hs', 'ovulacion', 'urgencia'],
    destacada: true,
  },
  {
    id: 8,
    pregunta: '¿Cómo funciona el "chip" (implante)?',
    respuesta: 'Es una pequeña varilla plástica flexible del tamaño de un fósforo que una profesional de salud coloca debajo de la piel en la cara interna del brazo con anestesia local. Libera una hormona constante (progestágeno) que impide la ovulación. Brinda 3 años de protección continua con más del 99% de efectividad, no se ve a simple vista y se puede retirar cuando vos lo decidas.',
    categoria: 'Anticonceptivos',
    tags: ['chip', 'implante subdermico', 'brazo', 'duracion 3 años', 'efectividad 99%', 'hormonal'],
    destacada: true,
  },
  {
    id: 9,
    pregunta: '¿Es verdad que el DIU se puede perder en la panza?',
    respuesta: '¡Falso! El DIU se ubica dentro de la cavidad del útero, la cual es un órgano muscular cerrado por el cuello uterino hacia la vagina. No existe ninguna abertura interna por la que pueda "irse a la panza" o desplazarse hacia otros órganos. Posee unos hilos guía muy finos que quedan en la vagina para su control periódico y extracción segura por parte del médico u obstétrica.',
    categoria: 'Mitos y Dudas',
    tags: ['diu', 'perder en la panza', 'mito', 'utero', 'hilos', 'colocacion'],
  },
  {
    id: 10,
    pregunta: 'Si uso inyecciones o el chip y no me viene la regla, ¿la sangre se me acumula o hace daño?',
    respuesta: 'No, en absoluto. La sangre no se acumula en ningún lugar ni causa daño a tu salud. La acción hormonal del implante o de las inyecciones hace que la pared interna del útero (endometrio) no crezca, por lo que simplemente no hay tejido que desprender ni sangrado menstrual que expulsar. Es un efecto totalmente esperable, común y benigno.',
    categoria: 'Mitos y Dudas',
    tags: ['sangre acumulada', 'no viene la regla', 'amenorrea', 'chip', 'inyecciones', 'mito', 'endometrio'],
  },
  {
    id: 11,
    pregunta: '¿Por qué el preservativo (forro) es tan importante?',
    respuesta: 'Porque es el ÚNICO método que brinda doble protección simultánea: evita embarazos no planificados y es el único que previene las Infecciones de Transmisión Sexual (ITS) como VIH, sífilis, gonorrea, clamidia y hepatitis B. Por eso, incluso si utilizás chip, pastillas o inyectables, se recomienda usar siempre preservativo en cada relación sexual.',
    categoria: 'Infecciones (ITS) y Prevención',
    tags: ['preservativo', 'forro', 'doble proteccion', 'its', 'vih', 'sifilis', 'prevencion'],
    destacada: true,
  },
  {
    id: 12,
    pregunta: '¿Se puede lavar y volver a usar un preservativo?',
    respuesta: '¡JAMÁS! Los preservativos son descartables de un solo uso. Lavarlos con agua o jabón daña la estructura del látex, crea microfisuras invisibles y quita el lubricante protector, perdiendo totalmente su eficacia frente al embarazo y las infecciones. Una vez finalizada la relación, se le hace un nudo y se arroja a la basura (nunca al inodoro).',
    categoria: 'Mitos y Dudas',
    tags: ['lavar preservativo', 'reusar', 'un solo uso', 'descartable', 'latex', 'rotura'],
  },
  {
    id: 13,
    pregunta: '¿Qué son las Infecciones de Transmisión Sexual (ITS)?',
    respuesta: 'Son infecciones provocadas por bacterias, virus o parásitos que se transmiten principalmente por contacto sexual desprotegido (vaginal, anal u oral). Las más frecuentes son sífilis, VIH, virus del papiloma humano (VPH), gonorrea, clamidia y hepatitis B. La mayoría pueden no dar síntomas al principio, por lo que los chequeos periódicos son fundamentales.',
    categoria: 'Infecciones (ITS) y Prevención',
    tags: ['its', 'infecciones transmision sexual', 'sifilis', 'vih', 'vph', 'gonorrea', 'clamidia', 'hepatitis'],
  },
  {
    id: 14,
    pregunta: '¿Cómo me doy cuenta si tengo una infección sexual?',
    respuesta: 'Los signos de sospecha frecuentes son: flujo o secreción inusual (con mal olor, color amarillo o verdoso), secreción por la uretra/pene, ardor al orinar, picazón intensa, llagas, úlceras o verrugas en la zona genital o anal, y dolor pélvico. Sin embargo, muchas ITS no causan síntomas visibles. Si tuviste relaciones sin preservativo, acercate al hospital para hacerte un chequeo preventivo.',
    categoria: 'Infecciones (ITS) y Prevención',
    tags: ['sintomas its', 'flujo', 'ardor al orinar', 'llagas', 'verrugas', 'picazon', 'chequeo'],
  },
  {
    id: 15,
    pregunta: '¿Qué es el Papanicolaou (PAP) y quién se lo tiene que hacer?',
    respuesta: 'Es un examen ginecológico rápido, indoloro y gratuito en el que se toma una pequeña muestra de células del cuello uterino para detectar a tiempo lesiones precancerosas provocadas por el VPH. Se lo deben realizar todas las personas con útero a partir de los 25 años (o a los 2-3 años del inicio de relaciones sexuales). En el Hospital Stivala se realiza gratis en el consultorio de obstetricia.',
    categoria: 'Cuidado, Higiene y Placer',
    tags: ['pap', 'papanicolaou', 'cuello uterino', 'vph', 'estudio ginecologico', 'cancer de cuello', 'gratis'],
  },
  {
    id: 16,
    pregunta: '¿Qué hago si se rompe el preservativo?',
    respuesta: 'Actuá rápido: 1) Si no usás otro método anticonceptivo, acudí cuanto antes a la guardia del Hospital Stivala (atención 24 hs) o al consultorio de obstetricia para solicitar la pastilla anticonceptiva de emergencia. 2) Consultá en la guardia o consultorio médico para evaluar la Profilaxis Post-Exposición (PEP) para prevenir el VIH e infecciones si la pareja tiene serología desconocida.',
    categoria: 'Anticonceptivos',
    tags: ['rotura preservativo', 'se rompio el forro', 'pastilla de emergencia', 'pep vih', 'guardia 24hs'],
  },
  {
    id: 17,
    pregunta: '¿Es normal tener dolores muy fuertes cuando menstrúo?',
    respuesta: 'Una molestia leve puede ocurrir, pero un dolor intenso que te impide ir a estudiar, trabajar o hacer tu vida cotidiana ¡NO es normal! Puede ser indicio de condiciones como endometriosis, miomas o procesos inflamatorios pélvicos. No normalices el dolor ni te automediques: solicitá un turno con ginecología o medicina general para que podamos ayudarte con un tratamiento oportuno.',
    categoria: 'Cuidado, Higiene y Placer',
    tags: ['dolor menstrual', 'regla dolorosa', 'dismenorrea', 'endometriosis', 'ginecologia', 'no normalizar'],
  },
  {
    id: 18,
    pregunta: '¿Cómo sé si estoy embarazada?',
    respuesta: 'La señal más habitual es el retraso menstrual en personas de ciclos regulares, que puede acompañarse de tensión mamaria, cansancio o náuseas. La manera certera de confirmarlo es mediante un test de embarazo en orina o en sangre. Podés solicitarlo de manera confidencial y gratuita en el consultorio de obstetricia o enfermería del Hospital Stivala.',
    categoria: 'Cuidado, Higiene y Placer',
    tags: ['retraso menstrual', 'test embarazo', 'sintomas embarazo', 'obstetricia', 'confirmacion', 'gratis'],
    destacada: true,
  },
  {
    id: 19,
    pregunta: '¿Qué significa el "consentimiento"?',
    respuesta: 'El consentimiento es el acuerdo libre, consciente, explícito y entusiasta de todas las personas involucradas en cualquier acto o práctica sexual. No es consentimiento si una persona está alcoholizada, bajo efectos de sustancias, asustada o bajo presión. Además, se puede revocar en cualquier instante: haber dicho que sí antes no obliga a continuar si sentís incomodidad o cambiás de parecer.',
    categoria: 'Derechos y Adolescencia',
    tags: ['consentimiento', 'deseo', 'acuerdo mutuo', 'respeto', 'limites', 'violencia', 'decidir'],
  },
  {
    id: 20,
    pregunta: '¿Qué debo hacer para higienizarme después de tener relaciones?',
    respuesta: 'Lo más aconsejable es orinar poco después del encuentro sexual (ayuda a arrastrar posibles bacterias fuera de la uretra y prevenir infecciones urinarias) y lavar la parte externa con agua tibia y jabón blanco o neutro. No realices duchas vaginales internas ni uses desodorantes íntimos perfumados, ya que dañan la flora protectora natural.',
    categoria: 'Cuidado, Higiene y Placer',
    tags: ['higiene', 'orinar despues de tener relaciones', 'jabon neutro', 'duchas vaginales', 'infeccion urinaria'],
  },
  {
    id: 21,
    pregunta: '¿Dónde debo guardar los preservativos?',
    respuesta: 'Guardalos en un lugar fresco, seco y al resguardo de la luz solar directa. Evitá llevarlos en la billetera apretada, en los bolsillos del pantalón o en la guantera de la moto o auto, porque el calor, la fricción continua y la presión degradan el látex y pueden provocar que se rompa durante el uso.',
    categoria: 'Infecciones (ITS) y Prevención',
    tags: ['guardar preservativos', 'billetera', 'calor', 'cuidado del latex', 'conservacion'],
  },
  {
    id: 22,
    pregunta: '¿Qué pasa si el preservativo me da alergia o picazón?',
    respuesta: 'Si tras usar preservativo sentís ardor, enrojecimiento o picazón, puede deberse a sensibilidad al látex o a ciertos componentes del lubricante. En esos casos existen preservativos sin látex (de poliuretano o poliisopreno) que son hipoalergénicos e igual de seguros. Consultanos en el hospital para orientarte sobre opciones adecuadas.',
    categoria: 'Infecciones (ITS) y Prevención',
    tags: ['alergia al latex', 'picazon', 'preservativo sin latex', 'poliuretano', 'irritacion'],
  },
  {
    id: 23,
    pregunta: '¿Cómo me hago el test de VIH (SIDA) en el hospital?',
    respuesta: 'Es muy sencillo: podés acercarte al laboratorio del Hospital Dr. Mario V. Stivala de lunes a viernes de 07:00 a 11:00 hs. Es un análisis 100% GRATUITO, voluntario y estrictamente confidencial. No necesitás orden médica ni estar en ayunas si se trata de un test rápido. El equipo te brindará contención y asesoramiento profesional.',
    categoria: 'Infecciones (ITS) y Prevención',
    tags: ['test vih', 'sida', 'laboratorio', 'la cocha', 'gratis', 'confidencial', 'sin orden'],
    destacada: true,
  },
  {
    id: 24,
    pregunta: '¿Me puedo quedar embarazada sin haber tenido "penetración"?',
    respuesta: 'Aunque la probabilidad es sumamente baja comparada con el coito con penetración, sí existe riesgo si hay contacto genital directo (roce sin ropa) con eyaculación o líquido preseminal fresco depositado sobre la entrada de la vulva, ya que los espermatozoides pueden tener movilidad. Para evitar sustos y riesgos, utilizá preservativo desde el inicio de cualquier juego sexual.',
    categoria: 'Mitos y Dudas',
    tags: ['embarazo sin penetracion', 'roce', 'liquido preseminal', 'riesgo', 'mito'],
  },
  {
    id: 25,
    pregunta: '¿Hay que cuidarse también al practicar sexo oral?',
    respuesta: '¡Sí! Aunque no hay riesgo de embarazo, a través del sexo oral se pueden transmitir diversas infecciones como herpes, sífilis, gonorrea, clamidia, VPH y hepatitis B. Para cuidarte, usá preservativo en el pene, o elaborá un campo de látex (abriendo un preservativo desenrollado y recortado) para colocar sobre la vulva o el ano.',
    categoria: 'Infecciones (ITS) y Prevención',
    tags: ['sexo oral', 'campo de latex', 'its', 'transmision', 'garganta', 'prevencion'],
  },
  {
    id: 26,
    pregunta: '¿Es normal que me duela al tener relaciones?',
    respuesta: '¡NO! Las relaciones sexuales nunca deben doler; deben ser placenteras, cómodas y deseadas. El dolor puede deberse a falta de lubricación suficiente, nerviosismo, tensión muscular o a alguna infección o condición ginecológica tratable. No te acostumbres a sufrir: acercate al consultorio de obstetricia, ginecología o medicina general para que te acompañemos con respeto y confidencialidad.',
    categoria: 'Cuidado, Higiene y Placer',
    tags: ['dolor en relaciones', 'dispareunia', 'placer', 'lubricacion', 'consulta confidencial', 'no normalizar el dolor'],
    destacada: true,
  },
  {
    id: 27,
    pregunta: '¿Es malo masturbarse?',
    respuesta: 'No, en absoluto. La masturbación es una práctica sexual completamente normal, saludable y segura en cualquier etapa de la vida. No causa ningún daño físico, ni problemas mentales ni afecta tu fertilidad futura. Es una forma natural de conocer tu propio cuerpo, descubrir qué te agrada y liberar tensiones sin riesgos de infecciones ni embarazos.',
    categoria: 'Cuidado, Higiene y Placer',
    tags: ['masturbacion', 'autoplacer', 'salud sexual', 'mitos masturbacion', 'seguro', 'normal'],
  },
  {
    id: 28,
    pregunta: '¿Por qué es importante anotar cuándo me viene la regla?',
    respuesta: 'Llevar un registro del primer día de cada menstruación (en un calendario, libreta o app del celular) te ayuda a conocer la regularidad y duración de tus ciclos, prever con exactitud tu próximo período, detectar retrasos tempranamente y brindar información clave al profesional de salud durante tus controles ginecológicos.',
    categoria: 'Cuidado, Higiene y Placer',
    tags: ['anotar regla', 'calendario menstrual', 'ciclo menstrual', 'control', 'gineco'],
  },
  {
    id: 29,
    pregunta: '¿Qué cuidados debo tener si empiezo con una nueva pareja sexual?',
    respuesta: 'El diálogo abierto y la protección son fundamentales: 1) Usar siempre preservativo desde el inicio en cada práctica sexual para prevenir ITS y embarazos no planificados. 2) Conversar sobre métodos anticonceptivos y antecedentes de salud. 3) Acercarse juntos al hospital para realizarse testeos rápidos y gratuitos de ITS (VIH, sífilis, hepatitis) de forma voluntaria y confidencial.',
    categoria: 'Infecciones (ITS) y Prevención',
    tags: ['nueva pareja sexual', 'cuidados', 'preservativo', 'testeo conjunto', 'dialogo', 'its'],
  },
  {
    id: 30,
    pregunta: '¿Es malo ver pornografía y qué consecuencias puede traer?',
    respuesta: 'Consumir pornografía no te convierte en una mala persona, pero es fundamental entender que es ficción con fines comerciales, no un modelo real de sexualidad. Confundir la pornografía con la realidad puede generar expectativas corporales irreales, frustración, dolor por falta de lubricación o preparación, y distorsionar el sentido del consentimiento, el afecto y el respeto mutuo.',
    categoria: 'Mitos y Dudas',
    tags: ['pornografia', 'ficcion', 'expectativas', 'realidad', 'consentimiento', 'consecuencias'],
  },
  {
    id: 31,
    pregunta: '¿Qué son la IVE y la ILE?',
    respuesta: 'Son derechos amparados por la Ley Nacional 27.610 en toda la Argentina. La IVE (Interrupción Voluntaria del Embarazo) permite interrumpir el embarazo hasta la semana 14 de gestación inclusive, sin necesidad de justificar causas. La ILE (Interrupción Legal del Embarazo) rige a partir de la semana 15 en caso de que el embarazo provenga de una violación o ponga en riesgo la vida o la salud de la persona gestante.',
    categoria: 'Derechos y Adolescencia',
    tags: ['ive', 'ile', 'ley 27610', 'interrupcion embarazo', 'semana 14', 'derechos reproductivos'],
    destacada: true,
  },
  {
    id: 32,
    pregunta: '¿Dónde puedo consultar si necesito una IVE o ILE?',
    respuesta: 'Podés solicitar turno o concurrir espontáneamente al consultorio de medicina general u obstetricia del Hospital Dr. Mario Víctor Stivala de La Cocha o al CAPS más cercano a tu domicilio. El equipo de salud tiene la obligación legal y profesional de atenderte con calidez, confidencialidad, trato digno y sin ningún tipo de juzgamiento moral.',
    categoria: 'Derechos y Adolescencia',
    tags: ['donde consultar ive ile', 'hospital stivala', 'caps la cocha', 'confidencialidad', 'trato digno'],
  },
  {
    id: 33,
    pregunta: '¿Qué pasa si en el Hospital de La Cocha no realizan la interrupción del embarazo?',
    respuesta: 'Si en el Hospital de La Cocha algún profesional ejerce su objeción de conciencia individual, la institución y la red del SIPROSA tienen la obligación legal y prioritaria de asegurar tu atención y coordinar de forma ágil y segura la derivación al centro de mayor complejidad de referencia sanitaria en el sur tucumano: el Hospital Regional de Concepción.',
    categoria: 'Derechos y Adolescencia',
    tags: ['derivacion ive', 'hospital concepcion', 'objecion de conciencia', 'garantia de atencion', 'siprosa'],
    destacada: true,
  },
  {
    id: 34,
    pregunta: '¿Puedo pedir una IVE o ILE siendo adolescente?',
    respuesta: '¡Sí! Las y los adolescentes entre 13 y 16 años pueden decidir y prestar su consentimiento por sí mismas/os para la interrupción cuando no involucre un procedimiento invasivo con riesgo grave para su vida. A partir de los 16 años, la ley considera que contás con plena capacidad para tomar decisiones sobre el cuidado de tu cuerpo como una persona adulta, con estricta reserva y confidencialidad.',
    categoria: 'Derechos y Adolescencia',
    tags: ['ive adolescente', 'ile adolescente', '13 a 16 años', 'autonomia', 'consentimiento', 'ley 27610'],
    destacada: true,
  },
];

export const healthyRecipesList: Recipe[] = [
  {
    id: 'rec-guiso-lentejas',
    title: 'Guiso Criollo Nutritivo de Lentejas y Verduras',
    prepTime: '40 minutos',
    servings: '5 a 6 porciones',
    category: 'Plato Principal Caliente',
    ingredients: [
      '400 g de lentejas secas (remojadas previamente)',
      '1 trozo grande de zapallo criollo (plomo o calabaza) cortado en cubos',
      '2 zanahorias medianas en rodajas',
      '1 cebolla picada y 1 pimiento morrón',
      '2 dientes de ajo y 1 tomate triturado',
      '250 g de carne magra en trozos pequeños (opcional)',
      'Condimentos de nuestra tierra: orégano fresco, comino y pimentón dulce (sin sal agregada)',
      '2 cucharadas de aceite de girasol',
    ],
    instructions: [
      'En una olla caliente con dos cucharadas de aceite, rehogar la cebolla, el pimiento y el ajo picados hasta transparentar.',
      'Incorporar la carne si se utiliza y dorar por 5 minutos.',
      'Agregar las lentejas escurridas, las zanahorias y el tomate triturado. Cubrir con agua caliente.',
      'Cocinar a fuego medio durante 20 minutos. Incorporar los cubos de zapallo para que no se deshagan de más.',
      'Añadir el comino, el pimentón y el orégano. Cocinar hasta que las lentejas y el zapallo estén tiernos y el caldo espeso.',
      'Servir caliente con unas gotas de limón fresco (el limón ayuda a fijar el hierro de las lentejas).',
    ],
    healthBenefits: 'Aporte extraordinario de hierro, fibra vegetal y betacarotenos. Bajo en grasas y sin exceso de sodio, ideal para cuidar la presión arterial y prevenir la anemia.',
    nutritionTip: 'Agregar unas gotas de limón o naranja en el plato o acompañar con mandarina de postre multiplica la absorción del hierro vegetal de las lentejas.',
    costEstimate: 'Muy económico',
  },
  {
    id: 'rec-carbonada',
    title: 'Carbonada Tradicional del Sur Tucumano (Baja en Sodio)',
    prepTime: '45 minutos',
    servings: '4 a 5 porciones',
    category: 'Almuerzo Familiar',
    ingredients: [
      '500 g de zapallo criollo tucumano',
      '2 choclos frescos desgranados o en rodajas',
      '1 batata o camote mediano en cubos',
      '300 g de carne de paleta o cuadril cortada chica',
      '1 cebolla y 1 puerro picados',
      '1 durazno orejón o fresco en trocitos (toque dulce tradicional)',
      'Pizca de canela, comino y laurel',
    ],
    instructions: [
      'Dorar la carne en una cacerola con apenas una gota de aceite.',
      'Sumar la cebolla y el puerro y rehogar unos minutos.',
      'Agregar agua o caldo de verduras casero sin sal, el laurel y cocinar por 15 minutos.',
      'Incorporar el zapallo, la batata y el choclo. Cocinar hasta que las verduras estén suaves.',
      'Agregar los trocitos de fruta en los últimos 5 minutos de cocción para dar el sabor agridulce característico de nuestra región.',
    ],
    healthBenefits: 'Rica en potasio, magnesio y energía sana sin necesidad de añadir cubitos comerciales que contienen altos niveles de sodio industrial.',
    nutritionTip: 'Usar laurel, comino y verduras dulces como batata o zapallo reemplaza los calditos en cubo y protege la presión arterial.',
    costEstimate: 'Bajo y accesible',
  },
  {
    id: 'rec-budin-calabaza',
    title: 'Budín Húmedo de Calabaza y Mandarina Regional',
    prepTime: '35 minutos de cocción',
    servings: '8 a 10 porciones',
    category: 'Desayuno o Merienda Escolar',
    ingredients: [
      '1 taza y media de puré de calabaza hervida o asada bien escurrida',
      'Jugo y ralladura de 2 mandarinas frescas tucumanas',
      '2 huevos',
      '1/3 taza de aceite de girasol',
      '1/2 taza de azúcar común o mascabo (mucho menos que los ultraprocesados)',
      '2 tazas de harina leudante o harina común con 1 cucharada de polvo de hornear',
      '1 cucharadita de esencia de vainilla',
    ],
    instructions: [
      'En un bol, batir los huevos con el azúcar, el aceite, el jugo y la ralladura de mandarina.',
      'Incorporar el puré de calabaza e integrar bien con cuchara de madera.',
      'Sumar la harina tamizada de a poco con movimientos envolventes.',
      'Volcar en una budinera previamente aceitada y enharinada.',
      'Hornear a temperatura moderada (180°C) durante 35-40 minutos hasta pinchar con un palillo y que salga seco.',
    ],
    healthBenefits: 'Reemplaza alfajores y galletitas de paquete por una opción casera, económica, con vitamina A y fibra natural para los chicos.',
    nutritionTip: 'Podés reemplazar la mitad de la harina común por harina integral o avena procesada para sumar más fibra y saciedad.',
    costEstimate: 'Muy económico',
  },
  {
    id: 'rec-locro-saludable',
    title: 'Locro Liviano de Maíz Blanco, Zapallo y Porotos',
    prepTime: '60 minutos',
    servings: '6 porciones',
    category: 'Plato Principal Caliente',
    ingredients: [
      '250 g de maíz blanco pisado y 150 g de porotos pallares o alubias (remojados la noche anterior)',
      '600 g de zapallo criollo cortado en cubos grandes',
      '300 g de carne magra (falda desgrasada o paleta) en trozos',
      '1 cebolla grande, 2 dientes de ajo y 1 cebollita de verdeo',
      '1 cucharadita de pimentón dulce, comino y pimienta negra',
      'Agua caliente cantidad necesaria (sin caldos industriales)',
    ],
    instructions: [
      'Colar el maíz y los porotos remojados y colocarlos en una olla grande cubiertos con abundante agua.',
      'Cuando rompa el hervor, bajar el fuego y cocinar 35 minutos espumando si hace falta.',
      'Agregar la carne magra cortada sin grasa visible y la cebolla picada.',
      'Incorporar el zapallo en cubos para que se deshaga parcialmente y espese de forma natural.',
      'Preparar una salsita rápida en sartén con 1 cucharada de aceite, cebollita de verdeo y pimentón dulce para servir por encima.',
    ],
    healthBenefits: 'Conserva toda la energía y fibra de nuestro plato tradicional tucumano, evitando embutidos grasos y exceso de sal para cuidar el corazón y el colesterol.',
    nutritionTip: 'Remojar las legumbres y el maíz 8 a 12 horas (tirando el agua del remojo) acorta el tiempo de gas y mejora mucho la digestión.',
    costEstimate: 'Muy económico',
  },
  {
    id: 'rec-humita-olla',
    title: 'Humita Casera en Olla con Choclo Fresco y Quesillo',
    prepTime: '35 minutos',
    servings: '4 porciones',
    category: 'Almuerzo Familiar',
    ingredients: [
      '6 choclos frescos rallados o procesados con su jugo',
      '1 trozo de zapallo anco rallado fino (200 g)',
      '1 cebolla y 1/2 pimiento rojo picados bien chiquitos',
      '150 g de quesillo tucumano o queso fresco bajo en sal en cubitos',
      'Albahaca fresca picada, pimentón dulce y pizca de nuez moscada',
      '2 cucharadas de aceite de girasol',
    ],
    instructions: [
      'Rehogar la cebolla y el pimiento en una olla con el aceite a fuego suave hasta que estén tiernos.',
      'Agregar el choclo rallado junto con el zapallo rallado y revolver constantemente con cuchara de madera.',
      'Cocinar a fuego bajo durante 15 a 20 minutos, agregando chorritos de agua o leche si espesa demasiado.',
      'Condimentar con albahaca fresca, pimentón y nuez moscada.',
      'Apagar el fuego, mezclar los cubitos de quesillo para que se fundan con el calor residual y servir tibia.',
    ],
    healthBenefits: 'Aporta hidratos de carbono complejos, fibra del choclo y calcio de buena calidad sin frituras ni harinas refinadas.',
    nutritionTip: 'Sumar zapallo rallado aporta cremosidad y vitamina A sin necesidad de agregar crema de leche ni manteca.',
    costEstimate: 'Bajo y accesible',
  },
  {
    id: 'rec-tortilla-acelga-horno',
    title: 'Tortilla de Acelga, Cebolla y Papa al Horno',
    prepTime: '35 minutos',
    servings: '4 porciones',
    category: 'Cena o Almuerzo Rápido',
    ingredients: [
      '1 atado grande de acelga bien lavada (hojas y pencas tiernas picadas)',
      '2 papas medianas cortadas en cubos chicos o rodajas finas',
      '1 cebolla grande picada y 1 diente de ajo',
      '4 huevos',
      '2 cucharadas de queso rallado o 100 g de queso fresco (opcional)',
      'Orégano, pimienta y 1 cucharada de aceite para la fuente',
    ],
    instructions: [
      'Hervir o cocinar al vapor las papas por 10 minutos hasta que estén tiernas pero firmes.',
      'En sartén apenas aceitada, saltear la cebolla, el ajo y la acelga picada 5 minutos hasta reducir su volumen y escurrir el exceso de líquido.',
      'Batir los huevos en un bol amplio con el orégano y la pimienta.',
      'Mezclar las papas, la acelga escurrida y los huevos batidos.',
      'Volcar en una fuente aceitada y hornear 20 minutos a fuego medio hasta que cuaje y dore suavemente.',
    ],
    healthBenefits: 'Cocinarla al horno en vez de frita reduce drásticamente las grasas saturadas y aprovecha el hierro, calcio y ácido fólico de la acelga.',
    nutritionTip: 'Acompañar con ensalada de tomate y limón convierte esta tortilla en una cena completa, liviana y muy rendidora.',
    costEstimate: 'Muy económico',
  },
  {
    id: 'rec-pastel-zapallo-carne',
    title: 'Pastel de Zapallo Anco y Carne Magra Desmenuzada',
    prepTime: '45 minutos',
    servings: '5 porciones',
    category: 'Almuerzo Familiar',
    ingredients: [
      '1 zapallo anco mediano (o mitad zapallo y 2 papas)',
      '400 g de carne molida especial (magra) o carne hervida desmenuzada',
      '1 cebolla, 1 pimiento verde y 1 zanahoria rallada',
      '2 huevos duros picados y 1 cucharada de pasas o aceitunas picadas (opcional)',
      'Comino, pimentón, nuez moscada y perejil fresco',
    ],
    instructions: [
      'Hervir o asar el zapallo pelado y cortado hasta que esté tierno; pisarlo haciendo un puré bien escurrido con nuez moscada.',
      'Aparte, saltear la cebolla, el pimiento y la zanahoria rallada; sumar la carne y cocinar hasta dorar.',
      'Condimentar con comino y pimentón; retirar del fuego y mezclar con el huevo duro picado y perejil.',
      'En una fuente para horno colocar la base de carne y verduras y cubrir con el puré de zapallo.',
      'Llevar al horno caliente durante 15 minutos hasta gratinar.',
    ],
    healthBenefits: 'Reemplazar todo o parte de la papa por zapallo baja el índice glucémico del plato, ideal para personas con diabetes o sobrepeso.',
    nutritionTip: 'Rallar zanahoria dentro del relleno rinde más porciones de carne y suma fibra y sabor natural.',
    costEstimate: 'Bajo y accesible',
  },
  {
    id: 'rec-ensalada-porotos-tomate',
    title: 'Ensalada Completa de Porotos, Arroz Frío, Tomate y Limón',
    prepTime: '20 minutos (con legumbres cocidas)',
    servings: '4 porciones',
    category: 'Plato Fresco de Verano',
    ingredients: [
      '2 tazas de porotos blancos o negros hervidos (sin sal)',
      '1 taza y media de arroz cocido y enfriado',
      '2 tomates perita firmes en cubos y 1/2 cebolla morada o blanca en juliana fina',
      '1 huevo duro por persona (opcional)',
      'Perejil picado, jugo de 1 limón tucumano y 2 cucharadas de aceite',
    ],
    instructions: [
      'Mezclar en una ensaladera los porotos cocidos fríos y el arroz suelto.',
      'Incorporar los cubos de tomate, la cebolla lavada en agua fría y el perejil fresco picado.',
      'Condimentar con el jugo de limón y el aceite justo antes de servir.',
      'Coroná con cuartos de huevo duro para aumentar el aporte proteico.',
    ],
    healthBenefits: 'Combinar legumbres (porotos) con cereales (arroz) forma proteínas completas comparables a las de la carne, a una fracción del costo.',
    nutritionTip: 'Dejar enfriar el arroz cocido genera almidón resistente, que ayuda a controlar mejor el azúcar en sangre y cuida la flora intestinal.',
    costEstimate: 'Muy económico',
  },
  {
    id: 'rec-pollo-limon-verduras',
    title: 'Pollo al Horno con Limón Tucumano, Batata y Zanahoria',
    prepTime: '50 minutos',
    servings: '4 porciones',
    category: 'Almuerzo Familiar',
    ingredients: [
      '4 cuartos traseros o pechugas de pollo sin piel',
      '2 batatas medianas y 3 zanahorias cortadas en bastones gruesos',
      '1 cebolla en cuartos y 2 dientes de ajo aplastados',
      'Jugo y rodajas de 2 limones tucumanos',
      'Romero o tomillo, orégano, pimentón y 2 cucharadas de aceite',
    ],
    instructions: [
      'Retirar toda la piel y grasa visible del pollo antes de colocarlo en la fuente.',
      'Distribuir alrededor los bastones de batata, zanahoria, cebolla y ajo.',
      'Rociar todo con el jugo de limón, aceite, orégano y pimentón.',
      'Hornear a temperatura moderada-alta durante 40 a 45 minutos dando vuelta las verduras a mitad de cocción.',
    ],
    healthBenefits: 'Al quitar la piel antes de hornear y usar limón y hierbas, se obtiene un plato muy sabroso con mínima grasa saturada y sin sal agregada.',
    nutritionTip: 'Dejá enfriar una parte para llevar en vianda al trabajo o escuela al día siguiente acompañado de hojas verdes.',
    costEstimate: 'Bajo y accesible',
  },
  {
    id: 'rec-sopa-crema-zapallo-arroz',
    title: 'Sopa Crema Casera de Zapallo, Zanahoria y Arroz',
    prepTime: '30 minutos',
    servings: '4 porciones',
    category: 'Cena Liviana o Niños',
    ingredients: [
      '500 g de zapallo criollo en cubos',
      '2 zanahorias en rodajas y 1 cebolla chica',
      '3 cucharadas soperas de arroz blanco o avena arrollada',
      '1 cucharada de queso blanco descremado o leche al servir (opcional)',
      '1 hoja de laurel, cúrcuma o pimentón suave y perejil',
    ],
    instructions: [
      'Colocar en una cacerola el zapallo, las zanahorias, la cebolla, el arroz y el laurel cubiertos con agua.',
      'Cocinar a fuego medio durante 20 a 25 minutos hasta que las verduras y el arroz estén bien blandos.',
      'Retirar el laurel y pisar con pisapapa o licuar hasta lograr una crema suave y homogénea.',
      'Servir tibia con perejil picado y una cucharadita de aceite crudo en el plato.',
    ],
    healthBenefits: 'Ideal para bebés a partir de los 6 meses, adultos mayores y personas recuperándose de cuadros digestivos o febriles.',
    nutritionTip: 'No necesita crema ni manteca: el propio almidón del arroz cocido le da una textura aterciopelada natural.',
    costEstimate: 'Muy económico',
  },
  {
    id: 'rec-empanadillas-verdura-horno',
    title: 'Canastitas al Horno de Acelga, Cebolla y Huevo',
    prepTime: '30 minutos',
    servings: '12 unidades',
    category: 'Vianda o Cena',
    ingredients: [
      '12 tapas de empanada para horno (preferentemente criollas finas)',
      '1 atado de acelga o espinaca lavada y picada',
      '1 cebolla grande rehogada',
      '2 huevos duros picados + 1 huevo crudo para ligar (o 150 g de ricota)',
      'Nuez moscada, orégano y pimienta',
    ],
    instructions: [
      'Saltear la cebolla picada y sumar la acelga cruda picada solo 3 minutos hasta que se ablande; escurrir bien en colador.',
      'Mezclar la verdura escurrida con la ricota o el huevo crudo, el huevo duro picado y los condimentos.',
      'Colocar el relleno en cada tapa y cerrar los bordes hacia arriba formando canastitas abiertas.',
      'Hornear en placa apenas aceitada 15 a 20 minutos hasta que la masa esté dorada.',
    ],
    healthBenefits: 'Prácticas para llevar al campo, la escuela o el trabajo, evitando embutidos, fiambres y masas fritas.',
    nutritionTip: 'Si sobra relleno, podés usarlo al día siguiente dentro de un omellette o sobre fideos integrales.',
    costEstimate: 'Muy económico',
  },
  {
    id: 'rec-higado-cebolla-arroz',
    title: 'Bifes de Hígado o Carne Magra con Cebolla y Puré Mixto',
    prepTime: '30 minutos',
    servings: '4 porciones',
    category: 'Almuerzo Antianemia',
    ingredients: [
      '400 g de hígado fresco en bifes finos (o carne magra tipo bola de lomo)',
      '2 cebollas grandes cortadas en pluma',
      '1 tomate maduro en rodajas, ajo y perejil',
      '2 papas y 300 g de zapallo para puré mixto',
      'Jugo de 1 limón y 1 cucharada de aceite',
    ],
    instructions: [
      'Hervir la papa y el zapallo juntos en trozos y hacer un puré cremoso con apenas un chorrito del agua de cocción o leche.',
      'En sartén amplia, rehogar las cebollas hasta que queden bien tiernas y dulces.',
      'Subir el fuego, apoyar los bifes de hígado o carne y cocinar 3 minutos por lado junto con el ajo y el tomate.',
      'Rociar con jugo de limón y perejil fresco picado al servir junto al puré mixto.',
    ],
    healthBenefits: 'El hígado es uno de los alimentos más económicos y ricos en hierro hemínico y vitamina B12, fundamental para prevenir anemia en niños, adolescentes y embarazadas.',
    nutritionTip: 'Remojar los bifes de hígado 15 minutos en leche o agua con limón antes de cocinar suaviza mucho su sabor para que les guste a los chicos.',
    costEstimate: 'Muy económico',
  },
  {
    id: 'rec-avena-mandarina-banana',
    title: 'Tortitas de Avena, Banana y Mandarina a la Sartén',
    prepTime: '15 minutos',
    servings: '6 a 8 tortitas',
    category: 'Desayuno o Merienda Escolar',
    ingredients: [
      '1 banana madura pisada con tenedor',
      '1 taza de avena arrollada tradicional',
      '1 huevo',
      'Jugo y ralladura de 1 mandarina tucumana (o 1/4 taza de leche)',
      '1 pizca de canela',
    ],
    instructions: [
      'Pisar la banana madura en un plato hondo hasta lograr un puré.',
      'Mezclar con el huevo batido, la avena, el jugo y ralladura de mandarina y la canela.',
      'Dejar reposar 5 minutos para que la avena absorba el líquido.',
      'Cocinar cucharadas de la mezcla en sartén antiadherente o apenas pincelada con aceite a fuego bajo 2 minutos por lado.',
    ],
    healthBenefits: 'Sin azúcar agregada ni grasas trans: brinda energía sostenida para la jornada escolar o laboral gracias a la fibra de la avena y el potasio de la fruta.',
    nutritionTip: 'Cuanto más madura esté la banana (con pintitas oscuras), más dulce queda la tortita sin necesidad de agregar azúcar.',
    costEstimate: 'Muy económico',
  },
  {
    id: 'rec-licuado-citrico-hortaliza',
    title: 'Jugo Natural de Naranja, Zanahoria y Menta Sin Azúcar',
    prepTime: '10 minutos',
    servings: '4 vasos',
    category: 'Hidratación Saludable',
    ingredients: [
      '4 naranjas o mandarinas de estación bien lavadas y exprimidas',
      '1 zanahoria mediana pelada y rallada fina',
      '500 ml de agua segura bien fría',
      'Hojitas frescas de menta o cedrón (opcional)',
    ],
    instructions: [
      'Exprimir las naranjas o mandarinas y volcar el jugo en la licuadora.',
      'Agregar la zanahoria rallada, el agua fría y las hojas de menta.',
      'Licuar durante 1 minuto hasta integrar bien; si se prefiere más suave se puede colar parcialmente conservando parte de la pulpa.',
      'Servir enseguida para aprovechar toda la vitamina C.',
    ],
    healthBenefits: 'Reemplaza gaseosas y jugos en polvo ricos en azúcar y colorantes por hidratación fresca con vitaminas A y C que refuerzan las defensas.',
    nutritionTip: 'Para diabéticos es siempre preferible comer la fruta entera con su fibra y dejar los jugos para ocasiones puntuales diluidos en agua.',
    costEstimate: 'Muy económico',
  },
  {
    id: 'rec-compota-manzana-pera-canela',
    title: 'Compota Casera de Fruta de Estación con Canela',
    prepTime: '20 minutos',
    servings: '4 porciones',
    category: 'Postre o Merienda Saludable',
    ingredients: [
      '4 frutas de estación (manzanas, peras o duraznos pelados y en gajos)',
      '1 taza de agua segura',
      '1 ramita de canela y cáscara limpia de limón o naranja',
      '1 cucharadita de pasas de uva (opcional, para endulzar naturalmente)',
    ],
    instructions: [
      'Colocar la fruta en cubos o gajos en una ollita junto con el agua, la canela y la cáscara cítrica.',
      'Tapar y cocinar a fuego suave durante 12 a 15 minutos hasta que la fruta esté tierna.',
      'Retirar la cáscara y la ramita de canela; se puede servir tibia o fría de la heladera.',
    ],
    healthBenefits: 'Postre cálido y liviano sin azúcar añadida, ideal para adultos mayores, niños pequeños o personas con diabetes o gastritis.',
    nutritionTip: 'Guardada en frasco limpio en la heladera dura hasta 3 días y sirve también para acompañar yogur natural o avena.',
    costEstimate: 'Muy económico',
  },
];

export const specialtiesList: MedicalSpecialty[] = [
  {
    id: 'esp-clinica',
    specialty: 'Clínica Médica',
    doctor: 'Dra. Ortiz (Lun, Mié, Vie) / Dr. Toledo (Mié) / Dra. Rivera (Mar, Jue) / Dr. Díaz (Lun y Jue tarde)',
    matricula: 'Plantel Médico de Adultos',
    days: 'Lunes a Viernes',
    hours: 'Mañanas: 08:00 a 12:00 hs | Tardes: 16:00 a 20:00 hs',
    room: 'Consultorios 1 y 2 (Pabellón Central)',
    turnMode: 'Programado con anticipación',
    requirements: ['DNI', 'Por turnos en mesa de entrada', 'Estudios médicos anteriores si los tuviera'],
  },
  {
    id: 'esp-neurologia',
    specialty: 'Neurología',
    doctor: 'Dr. López',
    matricula: 'Especialista en Neurología',
    days: 'Jueves',
    hours: '08:00 a 12:00 hs',
    room: 'Consultorio de Especialidades',
    turnMode: 'Programado con anticipación',
    requirements: ['Consultar turnos en mesa de entrada', 'DNI', 'Estudios neurológicos previos si posee'],
  },
  {
    id: 'esp-psicologia',
    specialty: 'Psicología',
    doctor: 'Lic. Ale y Lic. Serrano',
    matricula: 'Salud Mental y Consejería',
    days: 'Lunes a Viernes',
    hours: '08:00 a 12:00 hs',
    room: 'Consultorio de Salud Mental',
    turnMode: 'Programado con anticipación',
    requirements: ['Consultar turnos en mesa de entrada', 'DNI'],
  },
  {
    id: 'esp-nutricion',
    specialty: 'Nutrición',
    doctor: 'Lic. Escaño',
    matricula: 'Licenciada en Nutrición',
    days: 'Martes a la mañana y Jueves a la tarde',
    hours: 'Martes: 08:00 a 12:00 hs | Jueves: 16:00 a 20:00 hs',
    room: 'Consultorio de Nutrición',
    turnMode: 'Programado con anticipación',
    requirements: ['Consultar turnos en mesa de entrada', 'DNI', 'Laboratorios previos'],
  },
  {
    id: 'esp-kinesiologia',
    specialty: 'Kinesiología',
    doctor: 'Lic. Martel (Mañana: 08:00 a 12:00 hs) / Lic. Vildoza (Tarde: 16:00 a 20:00 hs)',
    matricula: 'Rehabilitación y Fisioterapia',
    days: 'Lunes a Viernes',
    hours: 'Mañana (08:00 a 12:00 hs) y Tarde',
    room: 'Pabellón de Kinesiología',
    turnMode: 'Programado con anticipación',
    requirements: ['Lic. Vildoza por la tarde requiere sacar turno', 'Derivación médica con diagnóstico', 'DNI'],
  },
  {
    id: 'esp-fonoaudiologia',
    specialty: 'Fonoaudiología',
    doctor: 'Lic. Sandes',
    matricula: 'Licenciada en Fonoaudiología',
    days: 'Lunes a Viernes',
    hours: '08:00 a 12:00 hs',
    room: 'Gabinete Fonoaudiológico',
    turnMode: 'Programado con anticipación',
    requirements: ['Consultar turnos en mesa de entrada', 'DNI', 'Derivación médica previa'],
  },
  {
    id: 'esp-cardiologia',
    specialty: 'Cardiología',
    doctor: 'Dra. Colombres',
    matricula: 'Especialista en Cardiología',
    days: 'Sábados',
    hours: 'A partir de las 11:00 hs',
    room: 'Consultorio de Cardiología',
    turnMode: 'Programado con anticipación',
    requirements: ['Se anota los días jueves en mesa de entrada', 'DNI', 'Traer electrocardiogramas previos'],
  },
  {
    id: 'esp-ginecologia',
    specialty: 'Ginecología',
    doctor: 'Dra. González',
    matricula: 'Especialista en Tocoginecología',
    days: 'Martes',
    hours: '08:00 a 12:00 hs',
    room: 'Consultorio Ginecológico',
    turnMode: 'Programado con anticipación',
    requirements: ['Sacar turno el día lunes por el consultorio de obstetricia', 'DNI', 'Estudios ginecológicos previos'],
  },
  {
    id: 'esp-pediatria',
    specialty: 'Pediatría',
    doctor: 'Dr. Borgues',
    matricula: 'Especialista en Pediatría',
    days: 'Jueves',
    hours: '08:00 a 12:00 hs',
    room: 'Consultorio Pediátrico',
    turnMode: 'Programado con anticipación',
    requirements: ['Por turnos en mesa de entrada', 'Libreta sanitaria y carnet de vacunas', 'DNI'],
  },
  {
    id: 'esp-traumatologia',
    specialty: 'Traumatología',
    doctor: 'Dr. Parrado',
    matricula: 'Ortopedia y Traumatología',
    days: 'Lunes y Miércoles',
    hours: 'Mañana (08:00 a 12:00 hs) y Tarde',
    room: 'Consultorio de Traumatología',
    turnMode: 'Programado con anticipación',
    requirements: ['Sacar turno por mesa de entrada', 'Radiografías si dispone', 'DNI'],
  },
  {
    id: 'esp-obstetricia',
    specialty: 'Obstetricia y Control PAP',
    doctor: 'Equipo de Licenciadas Obstétricas',
    matricula: 'Maternidad y Salud Perinatal',
    days: 'Atención 24 hs / PAP: Lunes a Viernes',
    hours: '24 hs / PAP: 08:00 a 12:00 hs y 17:00 a 20:00 hs',
    room: 'Maternidad y Consultorio Obstétrico',
    turnMode: 'Demanda espontánea matutina',
    requirements: ['Atención 24 hs por guardia. Para PAP presentarse en los horarios indicados con DNI.'],
  },
  {
    id: 'esp-odontologia',
    specialty: 'Odontología',
    doctor: 'Odontóloga Cueva Natalia',
    matricula: 'Salud Bucal Integral',
    days: 'Lunes, Martes y Jueves',
    hours: 'Lun y Mar: Mañana (08:00 a 12:00 hs) y Tarde | Jue: Mañana (08:00 a 12:00 hs)',
    room: 'Consultorio Odontológico N° 4',
    turnMode: 'Programado con anticipación',
    requirements: ['Consultar turnos en mesa de entrada', 'DNI', 'Higiene bucal previa'],
  },
  {
    id: 'esp-prematuro',
    specialty: 'Consultorio de Seguimiento del Prematuro',
    doctor: 'Equipo Pediátrico y Neonatal',
    matricula: 'Programa Provincial de Prematurez',
    days: 'Lunes a Viernes',
    hours: '07:00 a 13:00 hs',
    room: 'Consultorio Materno-Infantil Especializado',
    turnMode: 'Programado con anticipación',
    requirements: ['Consultar turnos en mesa de entrada', 'Libreta de recién nacido de riesgo', 'DNI'],
  },
];

export const untProjectsList: RuralInternshipProject[] = [
  {
    id: 'unt-relevamiento',
    title: 'Relevamiento Sociosanitario y Búsqueda Activa en Parajes Aislados',
    location: 'Parajes Los Pizarros, Huasa Pampa y Alto El Puesto',
    year: '2025 - 2026',
    summary: 'Los estudiantes del último año de la Facultad de Medicina de la UNT recorren las viviendas rurales junto a los agentes sanitarios, realizando historias clínicas socio-ambientales y detectando patologías no diagnosticadas.',
    impact: 'Más de 480 familias rurales visitadas en sus hogares, detectando oportunamente casos de hipertensión oculta, diabetes y niños con esquemas de vacunación incompletos.',
    activities: [
      'Visita domiciliaria en zonas de difícil acceso a caballo y a pie',
      'Toma de presión arterial y glucemia capilar',
      'Control de libretas de vacunación en niños y adultos',
      'Georreferenciación de familias vulnerables con necesidades especiales',
    ],
  },
  {
    id: 'unt-escuelas',
    title: 'Salud Integral en las Escuelas Rurales de La Cocha',
    location: 'Escuela N° 45 de Los Pizarros y Escuelas de Frontera del Dpto.',
    year: '2025 - 2026',
    summary: 'Jornadas de salud escolar donde los pasantes realizan controles de agudeza visual, salud bucal, crecimiento antropométrico y talleres didácticos de lavado de manos y prevención de parasitosis.',
    impact: 'Control de más de 650 alumnos de escuelas primarias rurales y entrega de cepillos dentales y guías nutricionales a sus familias.',
    activities: [
      'Pesquisa de problemas visuales y auditivos que interfieren en el aprendizaje',
      'Fluoración y enseñanza de técnica de cepillado',
      'Desparasitación preventiva según protocolos del Ministerio de Salud',
      'Talleres interactivos con títeres sobre alimentación saludable',
    ],
  },
  {
    id: 'unt-talleres-primeros-auxilios',
    title: 'Capacitación en Primeros Auxilios y Picaduras para Docentes Rurales',
    location: 'Hospital Dr. Stivala y Centros Comunales',
    year: '2026',
    summary: 'Capacitación práctica a maestros y líderes vecinales sobre reanimación cardiopulmonar básica (RCP), maniobra de Heimlich para atragantamiento y manejo inmediato de picaduras de escorpiones y víboras.',
    impact: '85 docentes de escuelas rurales certificados en maniobras de emergencia que salvan vidas antes del arribo de la ambulancia.',
    activities: [
      'Práctica con maniquíes de RCP para adultos y bebés',
      'Simulacros de mordedura de yarará y picadura de alacrán',
      'Armado de botiquín escolar de primeros auxilios',
    ],
  },
  {
    id: 'unt-chagas-investigacion',
    title: 'Investigación Epidemiológica: Seroprevalencia de Chagas en Gestantes',
    location: 'Área Operativa La Cocha (Hospital y 7 CAPS)',
    year: '2025',
    summary: 'Estudio descriptivo llevado adelante por la cátedra de PFO UNT en articulación con el laboratorio del hospital, evaluando la cobertura del tamizaje prenatal y el seguimiento del binomio madre-hijo.',
    impact: 'Garantía del 98.4% de tamizaje serológico en el primer control del embarazo en todo el departamento La Cocha.',
    activities: [
      'Análisis estadístico de registros de laboratorio',
      'Seguimiento domiciliario de recién nacidos de madres seropositivas',
      'Presentación de conclusiones en las Jornadas Científicas de Medicina de la UNT',
    ],
  },
];

export const untTestimonials = [
  {
    id: 'test-1',
    name: 'Dra. Lucía Soria',
    role: 'Médica egresada UNT - Pasante Cohorte 2024',
    text: 'Hacer la pasantía rural en el Hospital Stivala de La Cocha cambió para siempre mi forma de entender la medicina. Salir al monte con el agente sanitario Roberto y atender en el CAPS San Ignacio te enseña que antes de recetar un fármaco hay que comprender cómo vive la persona, si tiene agua potable y qué come. El equipo del hospital te abraza como a un colega más.',
  },
  {
    id: 'test-2',
    name: 'Dr. Matías Benítez',
    role: 'Médico Residente de Medicina General - Pasante Cohorte 2025',
    text: 'La experiencia de guardia y la autonomía supervisada que te dan los médicos de planta en La Cocha es incomparable con cualquier hospital de la capital. Aprendés a resolver urgencias, a suturar con precisión, a manejar un parto no planeado y a liderar traslados en ambulancia. Es la verdadera escuela de la salud pública argentina.',
  },
  {
    id: 'test-3',
    name: 'Dra. Valeria Mansilla',
    role: 'Coordinadora Docente Pasantía Rural UNT',
    text: 'Desde la Facultad de Medicina de la UNT tenemos un inmenso orgullo por este convenio con el Hospital Dr. Mario V. Stivala. Cada cohorte de pasantes llega con libros y se va con el corazón lleno de la calidez de la gente de La Cocha y la vocación sanitaria más pura.',
  },
];

// Datos complementarios para las nuevas subsecciones organizadas (conservando íntegros los arreglos existentes)
export interface PatientGeneralFAQ {
  id: string;
  category: 'Turnos y Atención' | 'Guardia y Urgencias' | 'Farmacia y Estudios' | 'CAPS y Derivaciones';
  question: string;
  answer: string;
}

export const patientGeneralFaqs: PatientGeneralFAQ[] = [
  {
    id: 'pfaq-turnos',
    category: 'Turnos y Atención',
    question: '¿En qué horario y cómo saco turno para consultorios externos?',
    answer:
      'La ventanilla central de Mesa de Entradas atiende presencialmente de lunes a viernes de 06:30 a 12:00 hs. También puede comunicarse a la línea directa de turnos (03865) 498-122 de lunes a viernes de 07:30 a 13:00 hs. Si vive en zonas rurales, el personal de su CAPS puede gestionar el turno protegido sin que deba trasladarse previamente.',
  },
  {
    id: 'pfaq-especialidades-turnos',
    category: 'Turnos y Atención',
    question: '¿Cómo funcionan los turnos especiales para Cardiología y Ginecología?',
    answer:
      'Para Cardiología (Dra. Colombres, sábados desde las 11:00 hs) los turnos se anotan previamente los días jueves en Mesa de Entradas. Para Ginecología (Dra. González, martes de 08:00 a 12:00 hs) el turno se solicita el día lunes en el consultorio de Obstetricia. Para Odontología, Pediatría, Neurología, Nutrición y Psicología se gestionan en Mesa de Entradas.',
  },
  {
    id: 'pfaq-documentacion',
    category: 'Turnos y Atención',
    question: '¿Qué documentación debo llevar siempre al hospital?',
    answer:
      'Es indispensable presentar su DNI físico o digital en cada consulta para registrar la prestación en el sistema del SIPROSA. En controles pediátricos se solicita la Libreta de Salud Infantil y el carnet de vacunación; en cardiología, electrocardiogramas o estudios previos; y en urgencias de guardia la falta de DNI nunca impide la atención médica inmediata.',
  },
  {
    id: 'pfaq-guardia',
    category: 'Guardia y Urgencias',
    question: '¿La Guardia funciona las 24 horas y necesita turno previo?',
    answer:
      'La Guardia Médica funciona todos los días del año, las 24 horas, sin turno previo. En la Guardia la atención es por gravedad y no por orden de llegada, siguiendo el sistema oficial de Triaje del Ministerio de Salud Pública de Tucumán: Rojo / Crítica (Atención Inmediata), Naranja / Emergencia (10 a 30 minutos), Amarillo / Urgencia (60 minutos), Verde / Urgencia Menor (2 horas) y Azul / Sin Urgencia (4 horas). Para consultas comunes o recetas conviene acudir a Consultorios Externos o a su CAPS más cercano.',
  },
  {
    id: 'pfaq-laboratorio',
    category: 'Farmacia y Estudios',
    question: '¿Cuál es el horario de extracción de Laboratorio y qué preparación requiere?',
    answer:
      'La toma de muestras en el Laboratorio del Hospital Dr. Mario V. Stivala se realiza de lunes a viernes de 07:00 a 09:30 hs (y atención general hasta las 11:00 hs para resultados y test rápidos de VIH). Para análisis de rutina bioquímica se requiere ayuno de 8 a 12 horas bebiendo únicamente agua.',
  },
  {
    id: 'pfaq-farmacia-vacunas',
    category: 'Farmacia y Estudios',
    question: '¿Las vacunas y los medicamentos de Farmacia tienen algún costo?',
    answer:
      'Todas las prestaciones son 100% públicas y gratuitas. El Vacunatorio aplica sin turno previo todas las vacunas del Calendario Nacional. La Farmacia Oficial dispensa medicamentos esenciales del Programa Remediar y programas crónicos (hipertensión, diabetes) presentando receta médica.',
  },
  {
    id: 'pfaq-caps-red',
    category: 'CAPS y Derivaciones',
    question: '¿Cuándo debo acudir primero a mi CAPS rural o contactar a mi Agente Sociosanitario?',
    answer:
      'Para controles de niño sano, vacunación, curaciones, toma de presión arterial, seguimiento de embarazo o entrega de medicación crónica, puede acudir primero al CAPS más cercano (La Invernada, Rumi Punco, CIC, Huasa Pampa Norte/Sud, Puesto Los Pérez o San Ignacio) o contactar a su Agente Sociosanitario (ASS). Si requiere especialista o estudio de mayor complejidad, el CAPS coordina su derivación al hospital.',
  },
];

export interface FamilyHealthTopic {
  id: string;
  title: string;
  tag: string;
  summary: string;
  keyMeasures: string[];
  whereToConsult: string;
}

export const familyHealthGuidesTopics: FamilyHealthTopic[] = [
  {
    id: 'fam-dengue',
    title: 'Prevención del Dengue y Control del Mosquito Aedes aegypti',
    tag: 'Vigilancia Estacional',
    summary:
      'El dengue se previene eliminando los criaderos de mosquitos en el hogar y el peridomicilio. Ante fiebre alta súbita, dolor detrás de los ojos, dolores musculares o articulares, sarpullido o sangrado, consulte sin demora en la guardia o CAPS más cercano.',
    keyMeasures: [
      'Vaciar, dar vuelta o tapar baldes, cubiertas, macetas y bebederos de animales cada 24 horas.',
      'Mantener patios desmalezados, canaletas limpias y tanques de agua herméticamente tapados.',
      'Usar repelente cada 4 a 6 horas, espirales en ambientes ventilados y tul en cunas de bebés.',
      'No automedicarse con aspirina ni ibuprofeno ante fiebre sospechosa; hidratarse con abundante agua y consultar al médico.',
    ],
    whereToConsult: 'Guardia 24 hs, Consultorios Externos y operativos barriales con Agentes Sociosanitarios.',
  },
  {
    id: 'fam-esi',
    title: 'Educación Sexual Integral (ESI), Cuidado del Cuerpo y Derechos',
    tag: 'Infancias, Adolescencias y Familias',
    summary:
      'La Educación Sexual Integral promueve el cuidado de la salud, el respeto por el propio cuerpo, los vínculos saludables libres de violencia, el consentimiento y el acceso confidencial y gratuito a información científica y métodos anticonceptivos desde los 13 años.',
    keyMeasures: [
      'Acompañamiento familiar dialogado sin prejuicios sobre cambios corporales, afectividad y autocuidado.',
      'Autonomía adolescente garantizada por ley a partir de los 13 años para recibir consejería y anticonceptivos gratuitos.',
      'Doble protección en cada práctica sexual utilizando preservativo para prevenir embarazos no planificados e ITS.',
      'Testeos gratuitos, voluntarios y confidenciales de VIH y Sífilis disponibles en el Laboratorio del hospital.',
    ],
    whereToConsult: 'Consultorio de Obstetricia, Psicología, Salud Sexual y talleres escolares de Pasantía UNT.',
  },
  {
    id: 'fam-mama',
    title: 'Prevención y Detección Temprana del Cáncer de Mama',
    tag: 'Salud de la Mujer',
    summary:
      'La detección precoz permite tratamientos oportunos y altamente efectivos. Se recomienda el control clínico mamario anual en el consultorio ginecológico u obstétrico y la realización de estudios por imágenes según edad y antecedentes familiares.',
    keyMeasures: [
      'Control clínico mamario periódico en el Consultorio de Ginecología (martes) u Obstetricia (lunes a viernes).',
      'Mamografía periódica recomendada a partir de los 40 años (o antes si existen antecedentes familiares directos).',
      'Consultar ante la aparición de bultos palpables, retracción o hundimiento de la piel, enrojecimiento o secreción por el pezón.',
      'Mantener hábitos protectores: alimentación rica en vegetales, actividad física regular y evitar el tabaco.',
    ],
    whereToConsult: 'Consultorio de Ginecología, Obstetricia y gestión de turnos de diagnóstico por imágenes en Mesa de Entrada.',
  },
];

export const fieldHealthInitiatives = [
  {
    id: 'terr-salud-casa',
    badge: 'Operativo Territorial Conjunto',
    title: 'Operativos "Salud en tu Casa"',
    area: 'Hospital Stivala + Agentes Sociosanitarios + Pasantía UNT',
    description:
      'Recorridas domiciliarias programadas casa por casa en barrios de La Cocha y parajes rurales para acercar el equipo de salud a las familias con mayor dificultad de traslado, realizando control de signos vitales, detección de factores de riesgo y actualización de historias clínicas familiares.',
    highlights: [
      'Visita integral por sectores junto a los Agentes Sociosanitarios (ASS) y rotantes de Medicina UNT.',
      'Control de presión arterial, glucemia capilar, peso, talla y seguimiento de embarazadas y puérperas.',
      'Búsqueda activa de pacientes con enfermedades crónicas (hipertensión, diabetes) para asegurar su medicación gratuita.',
      'Asignación de turnos protegidos en consultorios externos del hospital sin que el vecino haga fila.',
    ],
  },
  {
    id: 'terr-vacunacion',
    badge: 'Inmunización Comunitaria',
    title: 'Campañas de Vacunación Barrial y Rural',
    area: 'Vacunatorio Central + Red de CAPS + Terreno',
    description:
      'Despliegue territorial de brigadas de enfermería y agentes sanitarios en barrios, plazas, escuelas y parajes rurales para iniciar y completar esquemas del Calendario Nacional de Vacunación en niños, embarazadas, adultos mayores y grupos de riesgo.',
    highlights: [
      'Control y puesta al día de libretas sanitarias infantiles y certificados escolares.',
      'Aplicación de vacunas antigripal, antineumocócica, triple viral, VPH y vacuna VSR para embarazadas.',
      'Puestos móviles en zonas alejadas y coordinación permanente con los 7 CAPS del Área Operativa.',
      'Acceso gratuito sin turno previo también de lunes a viernes en el Vacunatorio del Hospital.',
    ],
  },
];

export const chronicPlazaCampaigns = [
  {
    id: 'cron-corazon',
    title: 'Campaña "Corazón Saludable"',
    subtitle: 'Prevención Cardiovascular e Hipertensión Arterial en Plazas',
    description:
      'Jornadas abiertas en plazas y espacios públicos de La Cocha orientadas a la detección precoz de hipertensión arterial, promoción de la actividad física comunitaria y consejería alimentaria baja en sodio para reducir el riesgo cardiovascular.',
    actions: [
      'Toma gratuita de presión arterial y control de pulso en postas saludables al aire libre.',
      'Consejería práctica para reducir la sal en las comidas y reemplazarla por hierbas y condimentos naturales.',
      'Caminatas saludables guiadas y derivación programada al Consultorio de Cardiología y Clínica Médica.',
    ],
    colorScheme: 'rose',
  },
  {
    id: 'cron-stop-diabetes',
    title: 'Campaña "Stop Diabetes"',
    subtitle: 'Pesquisa Metabólica y Educación Diabetológica Comunitaria',
    description:
      'Operativos preventivos en plazas y espacios vecinales destinados a identificar de manera temprana alteraciones de la glucemia, sensibilizar sobre alimentación saludable e instruir en el cuidado integral de pacientes que conviven con diabetes.',
    actions: [
      'Medición gratuita de glucemia capilar al paso y evaluación de factores de riesgo metabólico.',
      'Educación sobre plato saludable, reemplazo de bebidas azucaradas por agua segura y lectura de etiquetas.',
      'Taller de cuidado del pie diabético y articulación con el Programa Procordia y Farmacia del Hospital.',
    ],
    colorScheme: 'sky',
  },
];

export const radioProgramInfo = {
  title: 'Salud Escucha',
  station: 'FM Eco Sur 87.9',
  frequency: '87.9 MHz',
  description:
    'Espacio radial institucional del Hospital Dr. Mario V. Stivala y la Pasantía Rural UNT en FM Eco Sur 87.9, pensado para llevar información sanitaria clara, confiable y en lenguaje cotidiano a todos los hogares de La Cocha y los parajes rurales del sur tucumano.',
  objectives: [
    'Difundir los cronogramas semanales de atención de consultorios externos, operativos de PAP, vacunación y salidas a CAPS rurales.',
    'Brindar columnas educativas en vivo sobre prevención del dengue, diabetes, hipertensión, salud sexual integral y pautas de alarma pediátricas.',
    'Responder consultas e inquietudes enviadas por los oyentes y vecinos de la comunidad junto a médicos, enfermeros, obstétricas y pasantes UNT.',
    'Promover la participación ciudadana, derribar mitos frecuentes sobre salud y fortalecer el vínculo entre el hospital y las familias rurales.',
  ],
};

export const untExtensionHighlights = [
  {
    id: 'ext-el-corte',
    category: 'Extensión Escolar',
    title: 'Talleres Escolares en Escuela Secundaria El Corte',
    place: 'Escuela Secundaria El Corte · La Cocha',
    description:
      'Ciclo de talleres participativos coordinados por los estudiantes de la Pasantía Rural UNT junto al equipo docente escolar, abordando Educación Sexual Integral (ESI), prevención de consumos problemáticos, vínculos saludables, primeros auxilios y hábitos de vida saludable con adolescentes.',
  },
  {
    id: 'ext-las-palmeras',
    category: 'Salud Comunitaria y Salutogénesis',
    title: 'Bingo Musical para Adultos Mayores en Salón Las Palmeras',
    place: 'Salón Las Palmeras · La Cocha',
    description:
      'Encuentro comunitario de integración, recreación y promoción de la salud para adultos mayores. Combina música, juegos participativos y pausas activas con controles gratuitos de presión arterial, glucemia y consejería para el bienestar emocional y social.',
  },
  {
    id: 'ext-epidemiologia',
    category: 'Investigación Epidemiológica Local',
    title: 'Trabajos Epidemiológicos y Análisis de Situación de Salud (ASIS)',
    place: 'Área Operativa La Cocha (Hospital y 7 CAPS)',
    description:
      'Estudios de campo desarrollados por las cohortes PFO UNT sobre seroprevalencia de Chagas en gestantes, relevamiento sociosanitario en parajes aislados, factores de riesgo cardiovascular y adherencia a controles preventivos en la población rural.',
  },
];

export const untRotantesInfo = {
  overview:
    'Cada cohorte de estudiantes del último año de la carrera de Medicina (Práctica Final Obligatoria - PFO) de la Facultad de Medicina de la Universidad Nacional de Tucumán (UNT) integra el equipo asistencial y territorial del Hospital Dr. Mario V. Stivala. Durante su rotación, los rotantes actuales continúan la huella de más de 25 años de médicos formados en La Cocha.',
  currentCohortHighlights: [
    'Integración activa en Guardia Mayor 24 hs, Consultorios Externos, Sala de Internación y Obstetricia bajo supervisión médica permanente.',
    'Salidas semanales en móvil sanitario a los 7 CAPS del Área Operativa y recorridas domiciliarias con los Agentes Sociosanitarios.',
    'Diseño y ejecución de proyectos de extensión escolar (como Escuela Secundaria El Corte), encuentros comunitarios (Salón Las Palmeras) y columnas radiales en FM Eco Sur 87.9.',
  ],
  historicalLegacy:
    'Más de dos décadas de convenio docente-asistencial ininterrumpido entre la UNT y el Hospital Dr. Mario V. Stivala han formado a decenas de médicos generalistas, pediatras, tocoginecólogos y especialistas que hoy ejercen en el sistema público tucumano y del norte argentino.',
};

// Catálogo oficial de los 9 Programas de "Programas y Prevención"
// Cada programa cuenta con sus propios campos `driveFolderId` y `driveFolderUrl` listos para vincular su carpeta de Google Drive.
export const officialProgramsCatalog: OfficialProgramItem[] = [
  {
    id: 'prog-01-salud-escucha',
    number: '01',
    title: 'Programa de Extensión Comunitaria: "Salud Escucha"',
    shortTitle: 'Salud Escucha',
    category: 'comunicacion',
    categoryLabel: 'Comunicación Comunitaria',
    subtabTarget: 'comunicacion-comunitaria',
    scheduleMeta: 'Emisión semanal · Radio FM Eco Sur 87.9',
    description:
      'Como parte de las estrategias de comunicación en salud, prevención y vínculo directo con la comunidad del Área Operativa La Cocha, los médicos pasantes de la Pasantía Rural de la UNT junto al Hospital Dr. Mario V. Stivala desarrollan un espacio radial semanal destinado a la educación sanitaria y la participación ciudadana.',
    driveFolderId: '1nY4ScU8Cz2vMgjYs0woxeeMB9qsg75FJ',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1nY4ScU8Cz2vMgjYs0woxeeMB9qsg75FJ',
    galleryLabel: 'Galería Drive · Salud Escucha',
    galleryCaptions: [
      'Espacio radial "Salud Escucha" en FM Eco Sur 87.9 junto al equipo sanitario',
      'Educación sanitaria y prevención comunitaria para las familias de La Cocha',
      'Articulación comunicacional entre el Hospital Dr. Mario V. Stivala y la Pasantía UNT',
    ],
    blocks: [
      {
        heading: 'Transmisión y Frecuencia',
        items: [
          { label: 'Emisora', text: 'Radio "Eco Sur” — FM Eco Sur 87.9.' },
          {
            label: 'Modalidad',
            text: 'Intervenciones periódicas donde los pasantes abordan diferentes patologías de interés sanitario, causas, métodos de prevención, pautas de tratamiento y orientación clínica.',
          },
          {
            label: 'Participación abierta',
            text: 'Los oyentes pueden realizar preguntas y evacuar dudas en vivo durante la emisión.',
          },
        ],
        externalLink: {
          label: 'Escuchá la transmisión en vivo en www.fmecosur.com.ar',
          url: 'https://www.fmecosur.com.ar',
          kind: 'web',
        },
      },
      {
        heading: 'Canales de Participación e Interés Comunitario',
        intro:
          'El programa busca responder a las inquietudes reales de los vecinos de La Cocha y la región rural. Si tenés alguna sugerencia, duda o te gustaría que el equipo médico aborde un tema específico en las próximas emisiones:',
        items: [
          {
            label: 'Consultas y propuestas por correo electrónico',
            text: 'pasantia.hospitalmariovstivala@gmail.com',
            email: 'pasantia.hospitalmariovstivala@gmail.com',
          },
        ],
        closingHighlight:
          'La salud también se comunica: Acercar la voz del hospital y los CAPS a cada hogar a través de la radio fortalece la prevención y promueve el bienestar colectivo de toda la comunidad.',
      },
    ],
  },
  {
    id: 'prog-02-vacun-accion',
    number: '02',
    title: 'Programa de Inmunización: Vacun-Acción',
    shortTitle: 'Vacun-Acción',
    category: 'terreno',
    categoryLabel: 'Inmunización Barrial',
    subtabTarget: 'todos-programas',
    scheduleMeta: 'Todos los martes · Casa por casa y postas móviles',
    description:
      'Como parte de las estrategias de medicina preventiva y atención primaria en terreno que impulsa la Pasantía Rural de la UNT junto al Hospital Dr. Mario V. Stivala y los equipos de salud del Área Operativa La Cocha, se llevan adelante operativos barriales enfocados en la protección inmunológica de la comunidad.',
    driveFolderId: '1dtnJIoQZ5a68bBTgaL8HD806R1DBYYha',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1dtnJIoQZ5a68bBTgaL8HD806R1DBYYha',
    galleryLabel: 'Galería Drive · Vacun-Acción',
    galleryCaptions: [
      'Operativos de inmunización barrial "Vacun-Acción" todos los días martes',
      'Recorridos casa por casa junto a los Agentes Sociosanitarios de La Cocha',
      'Protección inmunológica prioritaria para niños, embarazadas y adultos mayores',
    ],
    blocks: [
      {
        heading: 'Modalidad y Cronograma en Terreno',
        items: [
          {
            label: 'Días de operativos',
            text: 'Se realizan todos los días martes, mediante recorridos casa por casa y postas móviles coordinadas junto a los agentes sociosanitarios de cada sector.',
          },
          {
            label: 'Población prioritaria',
            text: 'Vecinos de todas las edades, con especial énfasis en adultos mayores, embarazadas, niños pequeños y personas con factores de riesgo o patologías crónicas.',
          },
        ],
        warningNote:
          'Nota importante: Las salidas en terreno se suspenden los días de lluvia debido a las dificultades y el estado de los caminos rurales.',
      },
      {
        heading: '¿Por qué es importante vacunarse y cuáles son sus beneficios?',
        intro:
          'La vacunación antigripal anual es una herramienta fundamental de salud pública que cumple un rol clave en la protección individual y colectiva:',
        items: [
          {
            label: 'Prevención de formas graves',
            text: 'Reduce significativamente el riesgo de hospitalización, complicaciones respiratorias severas, neumonía y mortalidad asociadas al virus de la gripe.',
          },
          {
            label: 'Protección comunitaria (Inmunidad de rebaño)',
            text: 'Al vacunar a los miembros de la comunidad, se disminuye la circulación viral y se protege indirectamente a los grupos más vulnerables que no pueden recibir la vacuna.',
          },
          {
            label: 'Reducción del ausentismo y alivio del sistema sanitario',
            text: 'Evita cuadros agudos que sobrecarguen las guardias médicas del hospital durante los meses de mayor circulación estacional.',
          },
        ],
        closingHighlight:
          'Prevenir es cuidarnos entre todos: Vacunate a tiempo y colaborá con el equipo de salud para mantener a nuestra comunidad protegida.',
      },
    ],
  },
  {
    id: 'prog-03-corazon-diabetes',
    number: '03',
    title: 'Programas Comunitarios: "Corazón Saludable" y "Stop Diabetes"',
    shortTitle: 'Corazón Saludable y Stop Diabetes',
    category: 'plazas-cronicas',
    categoryLabel: 'Controles Cardiovasculares y Diabetes',
    subtabTarget: 'todos-programas',
    scheduleMeta: 'Todos los miércoles · Plaza Principal (Sin turno)',
    description:
      'En el marco de las actividades de promoción de la salud y prevención primaria impulsadas por la Pasantía Rural de la UNT junto al Hospital Dr. Mario V. Stivala y los equipos de APS del Área Operativa La Cocha, se llevan adelante jornadas preventivas abiertas a toda la comunidad en espacios públicos estratégicos.',
    driveFolderId: '1aM0fJc6hWrE7OikWOTWYP2ez08LG1WMy',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1aM0fJc6hWrE7OikWOTWYP2ez08LG1WMy',
    galleryLabel: 'Galería Drive · Corazón Saludable y Stop Diabetes',
    galleryCaptions: [
      'Postas saludables en la plaza principal de La Cocha todos los miércoles',
      'Controles preventivos de presión arterial y glucemia capilar sin turno previo',
      'Consejería en hábitos activos, nutrición y reconocimiento de pautas de alarma',
    ],
    blocks: [
      {
        heading: 'Modalidad y Ubicación',
        items: [
          {
            label: 'Días y horario',
            text: 'Todos los días miércoles, acercando los puestos sanitarios directamente al espacio público para facilitar el acceso de los vecinos sin necesidad de turno previo.',
          },
          {
            label: 'Punto de encuentro',
            text: 'Las actividades se desarrollan en la plaza principal de la localidad.',
          },
        ],
        externalLink: {
          label: 'Ver ubicación exacta de la plaza en Google Maps',
          url: 'https://maps.app.goo.gl/m1j22ThtRsvfairz6?g_st=iw',
          kind: 'maps',
        },
      },
      {
        heading: 'Prestaciones y Controles Preventivos en Plazas',
        intro:
          'Durante las jornadas, los médicos pasantes y los agentes sanitarios realizan evaluaciones clínicas rápidas y consejería personalizada:',
        items: [
          {
            label: '"Corazón Saludable"',
            text: 'Controles sistemáticos de la presión arterial para la detección precoz de hipertensión arterial, evaluación de factores de riesgo cardiovascular y orientación sobre hábitos cardiosaludables.',
          },
          {
            label: '"Stop Diabetes"',
            text: 'Mediciones de glucemia capilar (glucosa en sangre) orientadas a la pesquisa de alteraciones metabólicas, control de pacientes con factores de riesgo y diagnóstico oportuno.',
          },
        ],
      },
      {
        heading: 'Consejería, Prevención y Pautas de Alarma',
        intro: 'Cada control se complementa con un espacio de educación para la salud donde se aborda:',
        items: [
          {
            label: 'Estilo de vida activo y nutrición',
            text: 'Pautas sobre alimentación equilibrada baja en sodio y azúcares refinados, y la importancia de la actividad física diaria.',
          },
          {
            label: 'Reconocimiento de pautas de alarma',
            text: 'Educación a la comunidad para identificar síntomas de urgencia (como dolor precordial, mareos intensos, visión borrosa o sed excesiva) y saber cuándo acudir de inmediato al centro de salud u hospital.',
          },
        ],
        closingHighlight:
          'Salud cerca de la comunidad: Salir a los espacios públicos fortalece el vínculo entre el equipo médico y los vecinos, promoviendo el autocuidado y la prevención activa en cada etapa de la vida.',
      },
    ],
  },
  {
    id: 'prog-04-salud-en-tu-casa',
    number: '04',
    title: 'Programa Comunitario: "Salud en tu Casa"',
    shortTitle: 'Salud en tu Casa',
    category: 'terreno',
    categoryLabel: 'Atención Domiciliaria',
    subtabTarget: 'todos-programas',
    scheduleMeta: 'Todos los jueves · Recorridos barriales domiciliarios',
    description:
      'Como parte del compromiso territorial y preventivo de la Pasantía Rural de la UNT junto al Hospital Dr. Mario V. Stivala y los efectores del Área Operativa La Cocha, el programa "Salud en tu Casa" acerca la atención médica directamente a los hogares de la comunidad.',
    driveFolderId: '17_5VDwFWQszb8v75NW8XBiZKYU0QHEL1',
    driveFolderUrl: 'https://drive.google.com/drive/folders/17_5VDwFWQszb8v75NW8XBiZKYU0QHEL1',
    galleryLabel: 'Galería Drive · Salud en tu Casa',
    galleryCaptions: [
      'Recorridos barriales domiciliarios todos los días jueves en La Cocha',
      'Caminatas de terreno junto a Agentes Sociosanitarios y pasantes UNT',
      'Controles preventivos in situ para familias rurales, embarazadas y adultos mayores',
    ],
    blocks: [
      {
        heading: 'Metodología y Cronograma de Visitas',
        items: [
          {
            label: 'Recorridos barriales',
            text: 'Se realizan de forma periódica todos los días jueves, caminatas de terreno coordinadas junto a los agentes sanitarios de cada sector, quienes identifican las familias prioritarias, embarazadas, adultos mayores y pacientes con patologías crónicas.',
          },
          {
            label: 'Atención en terreno',
            text: 'Los médicos pasantes y el equipo de salud realizan controles clínicos preventivos in situ, facilitando el acceso a vecinos con dificultades de movilidad o lejanía respecto al centro asistencial.',
          },
        ],
        warningNote:
          'Nota importante: Las salidas en terreno se suspenden los días de lluvia debido a las condiciones y dificultades de acceso del terreno rural.',
      },
      {
        heading: 'Prestaciones Médicas y Acciones Sanitarias en Territorio',
        intro: 'Durante los operativos domiciliarios y barriales se llevan a cabo las siguientes intervenciones:',
        items: [
          {
            label: 'Controles cardiovasculares y metabólicos',
            text: 'Toma de presión arterial y medición de glucemia capilar para la detección temprana de factores de riesgo.',
          },
          {
            label: 'Consejería médica integral',
            text: 'Orientación personalizada sobre el cuidado y control de enfermedades crónicas no transmisibles (hipertensión, diabetes, obesidad).',
          },
          {
            label: 'Educación para la salud y prevención',
            text: 'Charlas informativas sobre hábitos de vida saludable, dengue, prevención de enfermedades estacionales y pautas de alarma ante urgencias médicas para saber cuándo acudir de inmediato al hospital o CAPS.',
          },
        ],
        closingHighlight:
          'Acercando la salud a cada rincón: Este trabajo conjunto entre los pasantes, los agentes sanitarios y la comunidad fortalece la red de atención primaria, garantizando un seguimiento humano, continuo y cercano.',
      },
    ],
  },
  {
    id: 'prog-05-papanicolaou-pap',
    number: '05',
    title: 'Programa de Prevención y Detección Oportuna: Papanicolaou (PAP)',
    shortTitle: 'Papanicolaou (PAP)',
    category: 'salud-sexual',
    categoryLabel: 'Salud Sexual y Reproductiva',
    subtabTarget: 'salud-sexual',
    scheduleMeta: 'Lunes a viernes 8:00 a 12:00 hs · Operativos en CAPS',
    description:
      'Como parte de las acciones de salud pública e inmunización que impulsa la Pasantía Rural de la UNT en articulación con el Hospital Dr. Mario V. Stivala y los efectores del Área Operativa La Cocha, se llevan adelante operativos continuos y consejería en salud sexual y reproductiva.',
    driveFolderId: '17s82d4A39hOiShadneWp59xI2xJDmDj9',
    driveFolderUrl: 'https://drive.google.com/drive/folders/17s82d4A39hOiShadneWp59xI2xJDmDj9',
    galleryLabel: 'Galería Drive · Papanicolaou (PAP)',
    galleryCaptions: [
      'Operativos gratuitos de Papanicolaou (PAP) en el Hospital y CAPS rurales',
      'Prevención del cáncer de cuello uterino y consejería en salud integral',
      'Atención continua en La Cocha y cronograma itinerante territorial',
    ],
    blocks: [
      {
        heading: 'Modalidad de Atención y Población Objetivo',
        items: [
          {
            label: 'En el Hospital',
            text: 'De lunes a viernes, en el horario de 8:00 a 12:00 hs.',
          },
          {
            label: 'En CAPS del Área Operativa',
            text: 'Cronograma itinerante en los distintos Centros de Atención Primaria de la Salud de la región.',
          },
          {
            label: 'Población Objetivo',
            text: 'Mujeres de 25 a 64 años (o según criterio médico ante casos particulares). Las mujeres fuera de este rango etario que requieran el estudio pueden realizar la consulta previa con el equipo de salud.',
          },
        ],
        externalLink: {
          label: 'Consultar calendario actualizado y puntos de atención en Google Drive',
          url: 'https://drive.google.com/drive/folders/1QRsoXkR_qzxdqUIu2-IGTz4JBclS0RCo',
          kind: 'drive',
        },
      },
      {
        heading: 'Preparación Previa para la Toma de Muestra',
        intro:
          'Para garantizar la fiabilidad y calidad de los resultados del estudio, se solicita tener en cuenta las siguientes pautas en las horas y días previos:',
        items: [
          { text: 'No haber tenido relaciones sexuales en las 24 horas previas al examen.' },
          { text: 'No estar cursando el período menstrual.' },
          { text: 'No presentar flujo genital abundante o infecciones activas en tratamiento.' },
          { text: 'Evitar el uso de óvulos, cremas vaginales o duchas vaginales en las 48 horas previas.' },
        ],
      },
      {
        heading: '¿Por qué es importante y cuáles son los beneficios del PAP?',
        intro:
          'El Papanicolaou (PAP) es un estudio citológico rápido, seguro y gratuito que cumple un rol fundamental en la medicina preventiva:',
        items: [
          {
            label: 'Detección temprana de lesiones',
            text: 'Permite identificar alteraciones celulares en el cuello uterino mucho antes de que se transformen en cáncer, etapa en la cual las posibilidades de tratamiento y curación completa son superiores al 90%.',
          },
          {
            label: 'Prevención del Virus del Papiloma Humano (VPH)',
            text: 'Ayuda a evaluar indirectamente los efectos de infecciones persistentes por cepas de alto riesgo oncogénico, permitiendo un seguimiento ginecológico oportuno.',
          },
          {
            label: 'Promoción de la salud integral',
            text: 'Cada consulta es un espacio de asesoramiento donde el equipo médico y de enfermería evacua dudas sobre métodos anticonceptivos, salud menstrual y autocuidado.',
          },
        ],
        closingHighlight:
          '¡Prevenir está en tus manos! Acercate a tu CAPS más cercano o al hospital para realizar tu control anual.',
      },
    ],
  },
  {
    id: 'prog-06-demanda-espontanea',
    number: '06',
    title: 'Consultorio de Demanda Espontánea (Triaje Azul y Verde)',
    shortTitle: 'Demanda Espontánea (Triaje)',
    category: 'plazas-cronicas',
    categoryLabel: 'Atención Asistencial y Prevención',
    subtabTarget: 'todos-programas',
    scheduleMeta: 'Lunes, miércoles y viernes · Triaje Azul y Verde',
    description:
      'Como parte de la articulación asistencial entre la Pasantía Rural de la UNT y el Hospital Dr. Mario V. Stivala, funciona el Consultorio de Demanda Espontánea destinado a la evaluación clínica inicial, orientación y atención oportuna de consultas agudas de baja complejidad.',
    driveFolderId: '1qRSLD83C6d7DsGu1FeGjgd-d6fSBlC3w',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1qRSLD83C6d7DsGu1FeGjgd-d6fSBlC3w',
    galleryLabel: 'Galería Drive · Demanda Espontánea',
    galleryCaptions: [
      'Consultorio de Demanda Espontánea (Triaje Azul y Verde) en el Hospital Stivala',
      'Evaluación clínica inicial supervisada por médicos de guardia y pasantes UNT',
      'Modernización del alta médica con guías claras y tamizaje preventivo',
    ],
    blocks: [
      {
        heading: 'Modalidad de Atención y Supervisión Clínica',
        items: [
          { label: 'Días de atención', text: 'Lunes, miércoles y viernes.' },
          {
            label: 'Población y tipo de consulta',
            text: 'Pacientes clasificados en el sistema de Triaje Azul (no urgente) y Triaje Verde (urgencia menor) que presentan cuadros clínicos agudos no graves o requieren consejería médica inmediata.',
          },
          {
            label: 'Trabajo interdisciplinario supervisado',
            text: 'La atención es llevada adelante por los médicos pasantes en estrecha comunicación y supervisión permanente con los médicos de guardia del hospital, quienes avalan las conductas terapéuticas y autorizan las prescripciones farmacológicas correspondientes.',
          },
        ],
      },
      {
        heading: 'Metas Principales y Ejes de Trabajo',
        items: [
          {
            label: 'Descomprimir el Servicio de Emergencias',
            text: 'Derivando el volumen de consultas no urgentes hacia un consultorio dedicado, permitiendo que el equipo de guardia priorice las urgencias reales y emergencias críticas (Triaje Rojo y Amarillo).',
          },
          {
            label: 'Estandarizar la Evaluación Inicial',
            text: 'Aplicar criterios clínicos unificados de valoración para detectar de manera rápida y segura cualquier signo de alarma que requiera atención prioritaria.',
          },
          {
            label: 'Fomentar la Prevención Dirigida',
            text: 'Sistematizar el tamizaje preventivo de los pacientes según su grupo etario y etapa vital, aprovechando la consulta espontánea para rastrear factores de riesgo cardiovascular, metabólico y oncológico.',
          },
          {
            label: 'Agilizar la Gestión de Derivaciones y Articulación',
            text: 'Proveer un marco protocolizado y ordenado para interconsultas, estudios complementarios o traslados seguros hacia otros niveles de complejidad o instituciones del sector privado cuando el caso lo amerite.',
          },
          {
            label: 'Modernizar el Alta Médica',
            text: 'Incorporar herramientas digitales mediante códigos QR para brindar al paciente acceso inmediato a guías claras sobre su diagnóstico, pautas de alarma y cuidados post-consulta desde su teléfono celular.',
          },
        ],
        closingHighlight:
          'Atención ágil, segura y ordenada: Este dispositivo optimiza los tiempos de espera en el hospital, mejora la calidad del seguimiento clínico y convierte cada consulta cotidiana en una oportunidad de prevención y educación para la salud.',
      },
    ],
  },
  {
    id: 'prog-07-ecnt',
    number: '07',
    title: 'Consultorio de Enfermedades Crónicas No Transmisibles (ECNT)',
    shortTitle: 'Consultorio ECNT',
    category: 'plazas-cronicas',
    categoryLabel: 'Atención y Seguimiento Crónico',
    subtabTarget: 'todos-programas',
    scheduleMeta: 'Programa permanente · Provisión mensual gratuita',
    description:
      'Como parte de los programas asistenciales permanentes del Hospital Dr. Mario V. Stivala y la red de Atención Primaria del Área Operativa La Cocha —con la participación colaborativa ocasional de los médicos de la Pasantía Rural de la UNT—, este consultorio está dedicado al seguimiento integral, control clínico y provisión continua de tratamientos para pacientes con patologías crónicas.',
    driveFolderId: '1jOl9xaa31mhl0XWnCg1sRWGWHIE7aAmR',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1jOl9xaa31mhl0XWnCg1sRWGWHIE7aAmR',
    galleryLabel: 'Galería Drive · Consultorio ECNT',
    galleryCaptions: [
      'Seguimiento clínico mensual para pacientes con hipertensión, diabetes y asma',
      'Provisión gratuita de medicación esencial a través de Farmacia y SIPROSA',
      'Educación terapéutica para prevenir complicaciones y mejorar la calidad de vida',
    ],
    blocks: [
      {
        heading: 'Patologías Abordadas y Seguimiento Clínico',
        intro: 'El servicio centraliza la atención programada y periódica de vecinos bajo programa con diagnóstico de:',
        items: [
          { text: 'Hipertensión Arterial (HTA)' },
          { text: 'Diabetes Mellitus (Tipo 1 y Tipo 2)' },
          { text: 'Asma Bronquial (y otras enfermedades respiratorias crónicas seleccionadas)' },
        ],
      },
      {
        heading: 'Prestaciones y Modalidad de Atención',
        items: [
          {
            label: 'Controles clínicos de rutina',
            text: 'Evaluación física periódica, monitoreo de presión arterial, medición de glucemia capilar, control antropométrico (peso e índice de masa corporal) y valoración del estado respiratorio según la patología de base.',
          },
          {
            label: 'Provisión mensual de medicación',
            text: 'Garantía de continuidad terapéutica mediante la entrega gratuita y mensual de los fármacos esenciales (antihipertensivos, hipoglucemiantes orales, insulinas, broncodilatadores y corticoides inhalados) a través de la farmacia hospitalaria y los programas nacionales/provinciales vigentes (SIPROSA).',
          },
          {
            label: 'Prevención de complicaciones y adherencia',
            text: 'Educación terapéutica sobre el uso correcto de la medicación (como la técnica inhalatoria o la aplicación de insulina), pautas nutricionales adaptadas y detección precoz de descompensaciones o daño de órgano blanco.',
          },
        ],
        closingHighlight:
          'Cuidado continuo para una mejor calidad de vida: Mantener los controles mensuales al día y cumplir con el tratamiento indicado permite prevenir internaciones, evitar complicaciones a largo plazo y acompañar de cerca a cada paciente de nuestra comunidad.',
      },
    ],
  },
  {
    id: 'prog-08-nutrisano',
    number: '08',
    title: 'Programa Escolar de Promoción de la Salud: "Nutrisano"',
    shortTitle: 'Programa Escolar "Nutrisano"',
    category: 'terreno',
    categoryLabel: 'Promoción Escolar y Nutrición',
    subtabTarget: 'todos-programas',
    scheduleMeta: 'Escuelas del Área Operativa · Lic. Sebastián Escaño',
    description:
      'Como parte de las estrategias de prevención primaria y promoción de hábitos saludables impulsadas por el Hospital Dr. Mario V. Stivala y el Área Operativa La Cocha —con la participación colaborativa ocasional de los médicos de la Pasantía Rural de la UNT—, el programa "Nutrisano" lleva la educación alimentaria directamente a las instituciones educativas de la comunidad.',
    driveFolderId: '', // Pegar aquí el ID de la carpeta de Google Drive de "Nutrisano"
    driveFolderUrl: '', // O pegar aquí el enlace completo: https://drive.google.com/drive/folders/...
    galleryLabel: 'Galería Drive · Programa Nutrisano',
    galleryCaptions: [
      'Talleres escolares participativos de alimentación saludable "Nutrisano"',
      'Trabajo conjunto entre el Lic. Sebastián Escaño y los Agentes Sociosanitarios',
      'Educación alimentaria e higiene desde la infancia en las escuelas de La Cocha',
    ],
    blocks: [
      {
        heading: 'Equipo a Cargo y Modalidad Territorial',
        items: [
          { label: 'Referente profesional', text: 'Licenciado en Nutrición Sebastián Escaño.' },
          {
            label: 'Articulación en terreno',
            text: 'Trabajo conjunto con los agentes sociosanitarios de cada sector, visitando las distintas escuelas del área operativa para alcanzar de manera directa a niños y adolescentes en etapa escolar.',
          },
        ],
      },
      {
        heading: 'Ejes Temáticos y Objetivos Educativos',
        intro: 'Durante los talleres participativos y charlas en las aulas se abordan contenidos adaptados a cada edad:',
        items: [
          {
            label: 'Alimentación equilibrada y variada',
            text: 'Incorporación diaria de frutas, verduras, agua segura y alimentos frescos, promoviendo una lectura crítica frente al consumo excesivo de productos ultraprocesados, bebidas azucaradas y golosinas.',
          },
          {
            label: 'Prevención de alteraciones nutricionales',
            text: 'Concientización temprana para prevenir tanto el sobrepeso y la obesidad infantil como los déficits nutricionales, favoreciendo un crecimiento y desarrollo óptimos.',
          },
          {
            label: 'Hábitos saludables integrales',
            text: 'Fomento de la importancia del desayuno diario, la higiene de los alimentos, el lavado de manos y la actividad física regular como pilares del bienestar escolar.',
          },
        ],
        closingHighlight:
          'Educar en salud desde la infancia: Incorporar hábitos alimentarios conscientes en la etapa escolar transforma a los chicos en multiplicadores de salud dentro de sus propios hogares y familias.',
      },
    ],
  },
  {
    id: 'prog-09-testeo-sifilis-vih',
    number: '09',
    title: 'Nodo de Prevención y Testeo Rápido: Sífilis y VIH',
    shortTitle: 'Testeo Rápido: Sífilis y VIH',
    category: 'salud-sexual',
    categoryLabel: 'Salud Sexual y Diagnóstico Oportuno',
    subtabTarget: 'salud-sexual',
    scheduleMeta: 'Lunes a viernes 8:00 a 12:00 hs · Sin orden médica',
    description:
      'Como parte de los programas de salud sexual, prevención y diagnóstico oportuno del Hospital Dr. Mario V. Stivala y el Área Operativa La Cocha —con la participación colaborativa ocasional de los médicos de la Pasantía Rural de la UNT—, este nodo ofrece atención confidencial, asesoramiento integral y acceso gratuito al testeo rápido de infecciones de transmisión sexual.',
    driveFolderId: '1FaBTXPhOFQdiGbONQ1umNanBBjcEx9Oa',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1FaBTXPhOFQdiGbONQ1umNanBBjcEx9Oa',
    galleryLabel: 'Galería Drive · Testeo Rápido Sífilis y VIH',
    galleryCaptions: [
      'Nodo de Prevención y Testeo Rápido gratuito y confidencial de Sífilis y VIH',
      'Atención a cargo de Valeria Gutiérrez (Enfermera) y Érica Martínez (Obstetricia)',
      'Resultados en 15 a 20 minutos con consejería personalizada sin orden médica',
    ],
    blocks: [
      {
        heading: 'Equipo Profesional a Cargo y Horarios de Atención',
        items: [
          {
            label: 'Valeria Gutiérrez',
            text: 'Enfermera Profesional (más de 15 años de servicio en la institución).',
          },
          {
            label: 'Érica Martínez',
            text: 'Licenciada en Obstetricia (más de 10 años de servicio en la institución).',
          },
          {
            label: 'Días y horarios',
            text: 'De lunes a viernes, de 8:00 a 12:00 hs (atención sin necesidad de orden médica previa).',
          },
        ],
      },
      {
        heading: '¿Cuáles son los beneficios del Test Rápido?',
        intro:
          'El test rápido de VIH y Sífilis es una herramienta fundamental de salud pública que permite conocer el estado serológico de manera sencilla y segura:',
        items: [
          {
            label: 'Resultados inmediatos en minutos',
            text: 'Mediante una simple punción en el dedo (gota de sangre), se obtiene el resultado en aproximadamente 15 a 20 minutos durante la misma consulta, evitando esperas prolongadas.',
          },
          {
            label: 'Gratuito, voluntario y estrictamente confidencial',
            text: 'Se realiza bajo absoluto resguardo de la privacidad del paciente y acompañado de consejería personalizada antes y después del estudio.',
          },
          {
            label: 'Diagnóstico precoz y tratamiento oportuno',
            text: 'Detectar la infección en etapas tempranas permite iniciar de inmediato el tratamiento correspondiente (la sífilis se cura completamente con penicilina y el VIH cuenta con tratamientos antirretrovirales altamente efectivos que garantizan una excelente calidad de vida y evitan la transmisión).',
          },
          {
            label: 'Protección materno-infantil (Control prenatal)',
            text: 'Resulta indispensable durante el embarazo para prevenir la transmisión vertical de madre a hijo, protegiendo la salud del bebé desde la gestación.',
          },
        ],
        closingHighlight:
          'Hacerse el test es un acto de cuidado y responsabilidad: Conocer tu diagnóstico a tiempo te permite acceder al tratamiento adecuado y cuidar tanto tu salud como la de tu pareja.',
      },
    ],
  },
];

// Precomputed search index items for instant full-text filtering
export const allSearchableItems: SearchResultItem[] = [
  // 1. Módulo Pacientes y Comunidad
  {
    id: 'hosp-triaje-guardia',
    title: 'Prioridad de Atención en Guardia (Triaje Oficial: Rojo, Naranja, Amarillo, Verde, Azul)',
    section: 'servicios',
    subtab: 'guardia',
    categoryLabel: 'Hospital y Servicios · Guardia 24 hs y Triaje',
    snippet: 'En la Guardia la atención es por gravedad y no por orden de llegada. Niveles oficiales del Ministerio de Salud Pública de Tucumán.',
    tags: ['triaje', 'triage', 'guardia', 'prioridad', 'rojo', 'naranja', 'amarillo', 'verde', 'azul', 'emergencia', 'critica', 'urgencia', 'donde consultar'],
  },
  // Red de CAPS Rurales (Apartado Información de CAPS)
  ...capsList.map((c) => ({
    id: c.id,
    title: c.name,
    section: 'comunidad' as const,
    subtab: 'caps-info',
    categoryLabel: 'Pacientes y Comunidad · Información de CAPS',
    snippet: c.isReferenceOnly
      ? c.description
      : `Ubicación: ${c.locality}. Horarios generales: ${c.schedule}. ${c.services.slice(0, 3).join(' · ')}.`,
    tags: [
      c.name.toLowerCase(),
      c.locality.toLowerCase(),
      ...(c.professionals?.map((p) => `${p.role} ${p.name}`.toLowerCase()) || []),
      ...(c.agents?.map((a) => `${a.name} ${a.phone}`.toLowerCase()) || []),
      'caps',
      'cic',
      'la cocha',
      'area operativa',
      'salud',
    ],
  })),
  // Agentes Sociosanitarios y Barrios (Apartado ASS y Barrios)
  ...healthSectorsList.map((sec) => ({
    id: sec.id,
    title: sec.agentName
      ? `${sec.sectorNumber} · ${sec.agentName}`
      : `${sec.sectorNumber} · ${sec.note || 'Sector dividido'}`,
    section: 'comunidad' as const,
    subtab: 'ass-barrios',
    categoryLabel: 'Pacientes y Comunidad · Agentes Sociosanitarios (ASS) y Barrios',
    snippet:
      sec.neighborhoods.length > 0
        ? `Barrios a cargo: ${sec.neighborhoods.join(', ')}.${sec.contactPhone ? ` Contacto: ${sec.contactPhone}` : ''}`
        : sec.description,
    tags: [
      sec.sectorNumber.toLowerCase(),
      sec.agentName?.toLowerCase() || '',
      sec.contactPhone || '',
      ...sec.neighborhoods.map((n) => n.toLowerCase()),
      'agente sociosanitario',
      'agente sanitario',
      'ass',
      'sector',
      'barrio',
    ].filter(Boolean),
  })),
  ...teamReferralContacts.map((ref) => ({
    id: ref.id,
    title: `${ref.name} (Referencia Agentes Sociosanitarios)`,
    section: 'comunidad' as const,
    subtab: 'ass-barrios',
    categoryLabel: 'Pacientes y Comunidad · Agentes Sociosanitarios (ASS) y Barrios',
    snippet: `Contacto directo: ${ref.phone}. ${ref.description}`,
    tags: [ref.name.toLowerCase(), ref.phone, 'agente sociosanitario', 'ass', 'referencia', 'contacto'],
  })),
  // 19 Guías de Cuidados en Casa y Pautas de Alarma
  ...homeCareGuides19.map((hg) => ({
    id: `home-care-${hg.id}`,
    title: `Guía de Cuidados en Casa ${hg.id}: ${hg.title}`,
    section: 'comunidad' as const,
    subtab: 'cuidados-casa',
    categoryLabel: 'Pacientes y Comunidad · Pautas de Alarma y Cuidados en Casa',
    snippet: `${hg.careItems[0]} ${hg.urgentItems ? hg.urgentItems[0] : ''}`,
    tags: [
      hg.title.toLowerCase(),
      'cuidados en casa',
      'pautas de alarma',
      'guardia',
      'urgente',
      ...hg.careItems.map((i) => i.toLowerCase().slice(0, 40)),
    ],
  })),
  ...healthGuidesList.map((g) => ({
    id: g.id,
    title: g.title,
    section: 'comunidad' as const,
    subtab: 'cuidados-casa',
    categoryLabel: 'Pacientes y Comunidad · Pautas de Alarma y Cuidados en Casa',
    snippet: `${g.summary} Signos clave y qué hacer de inmediato.`,
    tags: [g.title.toLowerCase(), 'alarma', 'urgencia', 'cuidado', 'casa', g.category],
  })),
  {
    id: 'pac-guias-dengue-esi-mama',
    title: 'Guías Preventivas y Tarjetas Descargables: Dengue, ESI, Cáncer de Mama y Vacunas',
    section: 'comunidad',
    subtab: 'cuidados-casa',
    categoryLabel: 'Pacientes y Comunidad · Pautas de Alarma y Cuidados en Casa',
    snippet: 'Material práctico y tarjetas descargables para familias sobre descacharrado contra el dengue, ESI, calendario de vacunas, HTA/Diabetes y cuidados en casa.',
    tags: ['dengue', 'esi', 'cancer de mama', 'guia familiar', 'prevencion', 'cuidados', 'tarjetas descargables', 'imprimir'],
  },
  // Rico y Sano (15 Recetas Saludables)
  ...healthyRecipesList.map((r) => ({
    id: r.id,
    title: r.title,
    section: 'comunidad' as const,
    subtab: 'rico-y-sano',
    categoryLabel: 'Pacientes y Comunidad · Rico y Sano (15 Recetas)',
    snippet: `Receta saludable: ${r.healthBenefits} Tiempo: ${r.prepTime}. Costo: ${r.costEstimate}.`,
    tags: [r.title.toLowerCase(), r.category.toLowerCase(), 'receta', 'nutricion', 'comida', 'saludable', 'rico y sano'],
  })),
  // Preguntas Frecuentes del Hospital
  {
    id: 'pac-faq-general',
    title: 'Preguntas Frecuentes (FAQ) del Hospital',
    section: 'comunidad',
    subtab: 'faq-hospital',
    categoryLabel: 'Pacientes y Comunidad · Preguntas Frecuentes del Hospital',
    snippet: 'Consultas habituales sobre horarios de ventanilla, qué llevar (DNI, libreta), preparación para laboratorio, farmacia Remediar y derivaciones desde CAPS.',
    tags: ['preguntas frecuentes', 'faq', 'pacientes', 'consultas', 'remediar', 'dni', 'laboratorio', 'estudios'],
  },
  {
    id: 'pac-turnos-estudios',
    title: 'Preparación para estudios, análisis de laboratorio y documentación',
    section: 'comunidad',
    subtab: 'faq-hospital',
    categoryLabel: 'Pacientes y Comunidad · Preguntas Frecuentes del Hospital',
    snippet: 'Qué llevar a la consulta y preparación de ayuno para laboratorio (07:00 a 09:30 hs) y estudios cardiológicos/ginecológicos.',
    tags: ['turno', 'turnos', 'preparacion estudios', 'ayuno', 'laboratorio', 'dni', 'libreta'],
  },
  // Salud Sexual y Reproductiva (Botón exclusivo)
  ...contraceptiveMethodsList.map((m) => ({
    id: m.id,
    title: m.name,
    section: 'comunidad' as const,
    subtab: 'salud-sexual',
    categoryLabel: 'Pacientes y Comunidad · Salud Sexual y Reproductiva',
    snippet: `${m.description} Duración: ${m.duration}. Gratuito en hospital y CAPS.`,
    tags: [m.name.toLowerCase(), 'anticonceptivo', 'salud sexual', 'chip', 'diu', 'pastillas', 'preservativo', 'pap', 'ive', 'ile'],
  })),
  ...preguntasFrecuentesSSR.map((f) => ({
    id: `faq-ssr-${f.id}`,
    title: f.pregunta,
    section: 'comunidad' as const,
    subtab: 'salud-sexual',
    categoryLabel: `Pacientes y Comunidad · Salud Sexual (${f.categoria})`,
    snippet: f.respuesta,
    tags: [f.pregunta.toLowerCase(), ...f.tags, 'faq', 'pregunta', 'salud sexual', 'ive', 'ile', 'pap'],
  })),

  // 2. Módulo Hospital y Red de Servicios
  {
    id: 'hosp-historia',
    title: 'Descripción del Hospital: Quiénes Somos, Historia, Misión y Visión',
    section: 'servicios',
    subtab: 'descripcion-hospital',
    categoryLabel: 'Hospital y Servicios · Descripción del Hospital',
    snippet: 'Institución pública de salud de segundo nivel de atención en La Cocha, galería de fotos Drive, misión, visión y enfoque sanitario rural.',
    tags: ['historia', 'mision', 'vision', 'filosofia', 'quienes somos', 'descripcion', 'stivala', 'la cocha', 'drive'],
  },
  {
    id: 'hosp-autoridades',
    title: 'Autoridades y Coordinaciones del Área Operativa La Cocha',
    section: 'servicios',
    subtab: 'autoridades',
    categoryLabel: 'Hospital y Servicios · Autoridades',
    snippet:
      'Dra. Sofía Valeria Robles (Dirección), Gabriela Amaya (Jefa de Enfermería), Noelia Luna (Coordinadora de CAPS), Marisol Lencinas (Coordinadora de Guardia Mayor) y Gustavo Gabriel Galbán (Supervisor de ASS).',
    tags: [
      'autoridades',
      'direccion',
      'sofia valeria robles',
      'tocoginecologa',
      'gabriela amaya',
      'jefa de enfermeria',
      'noelia luna',
      'coordinadora de caps',
      'marisol lencinas',
      'guardia mayor',
      'gustavo gabriel galban',
      'supervisor ass',
      '3865574108',
    ],
  },
  ...hospitalServicesList.map((s) => ({
    id: s.id,
    title: s.name,
    section: 'servicios' as const,
    subtab: s.id === 'serv-guardia' ? 'guardia' : 'especialidades-horarios',
    categoryLabel:
      s.id === 'serv-guardia'
        ? 'Hospital y Servicios · Guardia 24 hs'
        : `Hospital y Servicios · ${s.categoryLabel || 'Especialidades y Horarios'}`,
    snippet: `${s.description} Horario: ${s.schedule}. Profesionales: ${s.professionals?.join(', ') || 'Equipo asistencial'}.`,
    tags: [
      s.name.toLowerCase(),
      'servicio',
      'hospital',
      'guardia',
      'consultorios',
      s.badge.toLowerCase(),
      ...(s.professionals?.map((p) => p.toLowerCase()) || []),
      s.days?.toLowerCase() || '',
    ],
  })),
  ...specialtiesList.map((e) => ({
    id: e.id,
    title: `${e.specialty} (${e.doctor})`,
    section: 'servicios' as const,
    subtab: 'especialidades-horarios',
    categoryLabel: 'Hospital y Servicios · Especialidades y Horarios',
    snippet: `Atención: ${e.days} de ${e.hours} en ${e.room}. Modalidad: ${e.turnMode}.`,
    tags: [e.specialty.toLowerCase(), e.doctor.toLowerCase(), 'especialidad', 'medico', 'consultorio', 'turno'],
  })),
  ...officialProgramsCatalog.map((op) => ({
    id: op.id,
    title: `${op.number}. ${op.title}`,
    section: op.subtabTarget === 'salud-sexual' ? ('comunidad' as const) : ('servicios' as const),
    subtab: op.subtabTarget === 'salud-sexual' ? 'salud-sexual' : 'programas-oficiales',
    categoryLabel:
      op.subtabTarget === 'salud-sexual'
        ? `Pacientes y Comunidad · Salud Sexual y Reproductiva`
        : `Hospital y Servicios · Programas Oficiales (${op.categoryLabel})`,
    snippet: `${op.scheduleMeta}. ${op.description}`,
    tags: [
      op.title.toLowerCase(),
      op.shortTitle.toLowerCase(),
      op.categoryLabel.toLowerCase(),
      op.scheduleMeta.toLowerCase(),
      'programa',
      'prevencion',
      ...op.blocks.flatMap((b) => [
        b.heading.toLowerCase(),
        ...(b.items?.map((i) => `${i.label || ''} ${i.text}`.toLowerCase()) || []),
      ]),
    ],
  })),
  ...healthProgramsList.map((p) => ({
    id: p.id,
    title: p.title,
    section: 'servicios' as const,
    subtab: 'programas-oficiales',
    categoryLabel: 'Hospital y Servicios · Programas Oficiales',
    snippet: `${p.description} Destinatarios: ${p.targetAudience}.`,
    tags: [p.title.toLowerCase(), 'programa', 'actividad', 'prevencion', 'campaña', 'vacunacion', 'salud en tu casa'],
  })),
  ...diseasesList.map((d) => ({
    id: d.id,
    title: d.name,
    section: 'servicios' as const,
    subtab: 'programas-oficiales',
    categoryLabel: 'Hospital y Servicios · Patologías y Controles',
    snippet: `${d.definition} Síntomas y pautas de tratamiento en el hospital.`,
    tags: [d.name.toLowerCase(), 'enfermedad', 'tratamiento', 'patologia', 'salud', 'diabetes', 'hipertension'],
  })),

  // 3. Módulo Docencia e Investigación UNT
  {
    id: 'edu-pasantia',
    title: 'Sede Formativa PFO y Guía para el Estudiante Pasante (UNT)',
    section: 'institucional',
    subtab: 'sede-guia-pfo',
    categoryLabel: 'Docencia e Investigación · Sede Formativa PFO y Guía del Pasante',
    snippet: 'Sede Formativa de la Facultad de Medicina UNT en La Cocha: guía para el estudiante pasante, alojamiento, traslados a CAPS, rotantes y ateneos.',
    tags: ['pasantia', 'unt', 'medicina', 'rural', 'practica final obligatoria', 'pfo', 'guia pasante', 'universidad'],
  },
  {
    id: 'edu-nucleos',
    title: 'Los 4 Núcleos Conceptuales y 5 Núcleos de Prácticas (PFO – UNT)',
    section: 'institucional',
    subtab: 'nucleos-conceptuales-practicos',
    categoryLabel: 'Docencia e Investigación · Núcleos Conceptuales y Prácticos',
    snippet: 'Salud Familiar, Salud Comunitaria, Salutogénesis, Valores y Ética Médica, Práctica Clínica, Epidemiología, Programación en Salud, ASIS y Educación Médica Continuada.',
    tags: ['nucleos', 'conceptuales', 'practicas', 'salud familiar', 'salud comunitaria', 'salutogenesis', 'etica', 'asis', 'epidemiologia'],
  },
  {
    id: 'edu-rotantes',
    title: 'Rotantes Actuales e Históricos UNT',
    section: 'institucional',
    subtab: 'sede-guia-pfo',
    categoryLabel: 'Docencia e Investigación · Sede Formativa PFO y Guía del Pasante',
    snippet: 'Estudiantes de Medicina UNT en rotación rural, testimonios de egresados y trayectoria de más de 25 años de convenio docente.',
    tags: ['rotantes', 'estudiantes', 'testimonios', 'egresados', 'unt', 'medicos'],
  },
  ...untProjectsList.map((p) => ({
    id: p.id,
    title: p.title,
    section: 'institucional' as const,
    subtab: 'sede-guia-pfo',
    categoryLabel: 'Docencia e Investigación · Sede Formativa PFO y Guía del Pasante',
    snippet: `${p.summary} Ubicación: ${p.location}.`,
    tags: [p.title.toLowerCase(), 'proyecto', 'comunidad', 'unt', 'relevamiento', 'escuela', 'investigacion', 'extension', 'ateneo'],
  })),
  {
    id: 'edu-extension-el-corte-palmeras',
    title: 'Extensión Comunitaria, Protocolos y Ateneos: Esc. El Corte y Salón Las Palmeras',
    section: 'institucional',
    subtab: 'sede-guia-pfo',
    categoryLabel: 'Docencia e Investigación · Sede Formativa PFO y Guía del Pasante',
    snippet: 'Talleres escolares en la Escuela Secundaria El Corte, Bingo Musical para adultos mayores en Salón Las Palmeras, protocolos locales y devolución comunitaria.',
    tags: ['el corte', 'escuela secundaria', 'las palmeras', 'bingo musical', 'adultos mayores', 'extension', 'epidemiologia', 'protocolo', 'ateneo'],
  },
];

// ---------------------------------------------------------------------------
// PRIORIDAD DE ATENCIÓN (TRIAJE OFICIAL) - MINISTERIO DE SALUD PÚBLICA TUCUMÁN
// ---------------------------------------------------------------------------
export interface GuardiaTriageLevel {
  id: string;
  order: number;
  category: string;
  colorName: 'ROJO' | 'NARANJA' | 'AMARILLO' | 'VERDE' | 'AZUL';
  waitTime: string;
  communitySummary: string;
  examples: string;
  toneKey: 'red' | 'orange' | 'yellow' | 'green' | 'blue';
}

export const guardiaTriageInfo = {
  title: 'Prioridad de Atención (Triaje) en Guardia',
  mandatoryNotice: 'EN LA GUARDIA LA ATENCIÓN ES POR GRAVEDAD Y NO POR ORDEN DE LLEGADA',
  institutionName: 'Ministerio de Salud Pública — Gobierno de Tucumán',
  institutionUrl: 'https://www.msptucuman.gov.ar',
  institutionUrlLabel: 'www.msptucuman.gov.ar',
  howItWorksTitle: '¿Cómo se organiza la atención cuando llegás a la Guardia?',
  communityExplanation:
    'Al ingresar a la Guardia del Hospital Dr. Mario V. Stivala, el equipo de enfermería y medicina evalúa tus síntomas, presión, respiración y fiebre para asignarte un color según la urgencia médica real. De esta manera, una persona con riesgo de vida (Rojo o Naranja) siempre pasa primero aunque haya llegado después.',
  whenConsultoriosOrCaps:
    'Si tu cuadro es Azul o Verde leve (resfrío común, dolor de garganta sin fiebre alta, control de presión arterial, pedido de recetas, curación simple o certificado), te recomendamos sacar turno en Consultorios Externos (Mesa de Entrada o al (03865) 498-122) o acercarte a tu CAPS rural más cercano. Así evitás esperas de hasta 2 o 4 horas y ayudás a que la Guardia quede libre para las emergencias reales.',
};

export const guardiaTriageLevels: GuardiaTriageLevel[] = [
  {
    id: 'triage-rojo',
    order: 1,
    category: 'CRÍTICA',
    colorName: 'ROJO',
    waitTime: 'ATENCIÓN INMEDIATA',
    communitySummary: 'Riesgo de vida inmediato. Pasa directo al Shockroom sin esperar.',
    examples: 'Paro cardíaco o respiratorio, asfixia grave, inconsciencia, convulsiones activas, accidente grave o hemorragia muy abundante.',
    toneKey: 'red',
  },
  {
    id: 'triage-naranja',
    order: 2,
    category: 'EMERGENCIA',
    colorName: 'NARANJA',
    waitTime: '10 - 30 MINUTOS',
    communitySummary: 'Situación de alto riesgo que puede empeorar rápido si no se atiende pronto.',
    examples: 'Dolor fuerte en el pecho, falta de aire marcada, picadura de alacrán en niños o con síntomas generales, bebé muy decaído o fiebre altísima.',
    toneKey: 'orange',
  },
  {
    id: 'triage-amarillo',
    order: 3,
    category: 'URGENCIA',
    colorName: 'AMARILLO',
    waitTime: '60 MINUTOS',
    communitySummary: 'Requiere evaluación médica pronta y estudios, aunque no hay riesgo de vida inmediato.',
    examples: 'Fractura o golpe fuerte sin sangrado grave, cólico intenso, deshidratación moderada, fiebre persistente o dolor abdominal fuerte.',
    toneKey: 'yellow',
  },
  {
    id: 'triage-verde',
    order: 4,
    category: 'URGENCIA MENOR',
    colorName: 'VERDE',
    waitTime: '2 HORAS',
    communitySummary: 'Molestia aguda leve que puede esperar mientras se atienden casos rojos, naranjas y amarillos.',
    examples: 'Lastimaduras chicas, dolor de oído o garganta moderado, vómitos aislados sin deshidratación o picaduras leves sin alarma.',
    toneKey: 'green',
  },
  {
    id: 'triage-azul',
    order: 5,
    category: 'SIN URGENCIA (Consulta)',
    colorName: 'AZUL',
    waitTime: '4 HORAS',
    communitySummary: 'Consulta clínica común sin riesgo. Se recomienda atenderse en Consultorios Externos o en su CAPS.',
    examples: 'Resfrío leve, control de presión o glucemia sin malestar, renovación de recetas, lectura de análisis de rutina o certificados.',
    toneKey: 'blue',
  },
];

// ---------------------------------------------------------------------------
// ASISTENTE INTERACTIVO DE ORIENTACIÓN ("¿DÓNDE Y CUÁNDO CONSULTAR?")
// ---------------------------------------------------------------------------
export interface SymptomOrientationItem {
  id: string;
  title: string;
  shortHint: string;
  emoji: string;
  destination: 'guardia-roja' | 'guardia-naranja' | 'demanda-espontanea' | 'caps-rural' | 'consultorios';
  destinationLabel: string;
  triageBadge: string;
  whereToGo: string;
  whatToDoNow: string;
  whatToBring: string;
  relatedHomeGuideId?: number;
  targetAction: 'triaje' | 'caps' | 'servicios' | 'emergencia';
  colorKey: 'red' | 'orange' | 'amber' | 'teal' | 'sky' | 'emerald';
}

export const symptomOrientationItems: SymptomOrientationItem[] = [
  {
    id: 'ori-dolor-pecho-ahogo',
    title: 'Dolor fuerte en el pecho, desmayo o falta grave de aire',
    shortHint: 'Accidente serio, convulsiones o sangrado abundante',
    emoji: '🚨',
    destination: 'guardia-roja',
    destinationLabel: 'Ir YA a la Guardia 24 hs (o llamar al 107)',
    triageBadge: 'TRIAJE ROJO · CRÍTICA (ATENCIÓN INMEDIATA)',
    whereToGo:
      'Ingresá directo por el portón este de la Guardia del Hospital Dr. Mario V. Stivala (Av. San Martín s/n). Si no podés trasladarte, llamá al 107 o al (03865) 498-120.',
    whatToDoNow:
      'No esperes turno ni vayas al CAPS. Sentá o acostá de costado a la persona, aflojale la ropa y avisá apenas llegues en la puerta de Guardia.',
    whatToBring: 'No hace falta DNI ni orden médica para ser atendido en una emergencia.',
    targetAction: 'emergencia',
    colorKey: 'red',
  },
  {
    id: 'ori-fiebre-ninos-alacran',
    title: 'Fiebre alta en bebés o niños, o picadura de alacrán',
    shortHint: 'Bebé menor de 3 meses, decaimiento o alacrán',
    emoji: '🌡️',
    destination: 'guardia-naranja',
    destinationLabel: 'Ir a la Guardia 24 hs del Hospital',
    triageBadge: 'TRIAJE NARANJA / AMARILLO · PRIORIDAD EN GUARDIA',
    whereToGo:
      'Acercate a la Guardia 24 hs del Hospital Dr. Mario V. Stivala para evaluación rápida por enfermería y médico de guardia.',
    whatToDoNow:
      'Si fue picadura de alacrán, poné hielo o paño frío y NO hagas cortes ni torniquetes. Si el niño tiene fiebre, dale líquido y no lo abrigues de más.',
    whatToBring: 'DNI del niño y Libreta de Salud / carnet de vacunas si los tenés a mano.',
    relatedHomeGuideId: 8,
    targetAction: 'triaje',
    colorKey: 'orange',
  },
  {
    id: 'ori-malestar-agudo-leve',
    title: 'Dolor de garganta, oído, tos leve, erupción o lastimadura chica',
    shortHint: 'Cuadro reciente que no es emergencia de vida',
    emoji: '🩺',
    destination: 'demanda-espontanea',
    destinationLabel: 'Consultorio de Demanda Espontánea (Triaje Azul y Verde)',
    triageBadge: 'TRIAJE VERDE / AZUL · DEMANDA ESPONTÁNEA',
    whereToGo:
      'El Hospital cuenta con Consultorio de Demanda Espontánea (lunes, miércoles y viernes) para casos leves sin riesgo, además del CAPS de tu barrio o paraje.',
    whatToDoNow:
      'Si vas a la Guardia común con un cuadro leve, recordá que la atención es por gravedad y podés esperar de 2 a 4 horas. Conviene consultar en Demanda Espontánea o tu CAPS.',
    whatToBring: 'DNI físico o digital y estudios o recetas previas si tenés.',
    relatedHomeGuideId: 1,
    targetAction: 'servicios',
    colorKey: 'sky',
  },
  {
    id: 'ori-embarazo-nino-sano',
    title: 'Control de embarazo, bebé sano, PAP o vacunas del calendario',
    shortHint: 'Controles preventivos gratuitos sin urgencia',
    emoji: '🤰',
    destination: 'consultorios',
    destinationLabel: 'Consultorios del Hospital o tu CAPS Rural',
    triageBadge: 'ATENCIÓN PROGRAMADA Y PREVENTIVA · 100% GRATIS',
    whereToGo:
      'Consultorio de Obstetricia (Lun a Vie 07:00 a 19:00 hs), Vacunatorio del Hospital (Lun a Vie 08:00 a 17:00 hs sin turno) o en tu CAPS rural más cercano.',
    whatToDoNow:
      'Si tenés pérdidas, presión alta, dolor fuerte de panza o dejaste de sentir al bebé, acudí de inmediato a la Guardia 24 hs.',
    whatToBring: 'DNI, carnet perinatal o Libreta de Salud y carnet de vacunas.',
    targetAction: 'caps',
    colorKey: 'teal',
  },
  {
    id: 'ori-recetas-hta-diabetes',
    title: 'Renovar receta crónica (Presión o Diabetes) o curación simple',
    shortHint: 'Seguimiento ECNT, Remediar o toma de presión',
    emoji: '💊',
    destination: 'caps-rural',
    destinationLabel: 'Tu CAPS más cercano, Agente Sanitario o Consultorio ECNT',
    triageBadge: 'APS Y CONSULTORIO ECNT · SIN HACER GUARDIA',
    whereToGo:
      'Acercate a tu CAPS rural (La Invernada, Rumi Punco, CIC, Huasa Pampa, Los Pérez o San Ignacio), hablá con tu Agente Sociosanitario (ASS) o anotate en Consultorios Externos.',
    whatToDoNow:
      'No esperes en la Guardia para renovar remedios de Remediar: en tu CAPS te controlan la presión/azúcar y gestionan turnos protegidos en el hospital sin viajar de más.',
    whatToBring: 'DNI, receta o envases de tu medicación habitual y cuaderno de controles.',
    targetAction: 'caps',
    colorKey: 'emerald',
  },
];

// ---------------------------------------------------------------------------
// LÍNEAS CRÍTICAS DE EMERGENCIA Y AYUDA 24 HS
// ---------------------------------------------------------------------------
export interface CriticalEmergencyLine {
  id: string;
  number: string;
  telHref: string;
  label: string;
  shortLabel: string;
  description: string;
  tone: 'rose' | 'indigo' | 'purple' | 'amber';
}

export const criticalEmergencyLines: CriticalEmergencyLine[] = [
  {
    id: 'line-107',
    number: '107',
    telHref: 'tel:107',
    label: 'Emergencias y Ambulancia (107)',
    shortLabel: '107 Ambulancia',
    description: 'Línea gratuita provincial para emergencias médicas, accidentes en vía pública y traslados urgentes.',
    tone: 'rose',
  },
  {
    id: 'line-guardia',
    number: '(03865) 498-120',
    telHref: 'tel:03865498120',
    label: 'Guardia Hospital Stivala 24 hs',
    shortLabel: 'Guardia 498-120',
    description: 'Mesa directa de la Guardia Médica Mayor y Shockroom en La Cocha, abierta todos los días las 24 hs.',
    tone: 'amber',
  },
  {
    id: 'line-135',
    number: '135',
    telHref: 'tel:135',
    label: 'Salud Mental y Prevención del Suicidio (135)',
    shortLabel: '135 Salud Mental',
    description: 'Asistencia gratuita y confidencial las 24 horas ante crisis emocionales, angustia severa o riesgo suicida.',
    tone: 'indigo',
  },
  {
    id: 'line-144',
    number: '144',
    telHref: 'tel:144',
    label: 'Violencia de Género (144)',
    shortLabel: '144 Violencia',
    description: 'Atención, contención y asesoramiento gratuito, anónimo y las 24 horas frente a situaciones de violencia.',
    tone: 'purple',
  },
];

// ---------------------------------------------------------------------------
// TARJETAS VISUALES DESCARGABLES E IMPRIMIBLES (COMUNIDAD Y CAPS)
// ---------------------------------------------------------------------------
export interface PrintableVisualCard {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  colorKey: 'emerald' | 'rose' | 'sky' | 'amber';
  keyPoints: string[];
  importantNote: string;
  externalDriveUrl?: string;
  externalDriveLabel?: string;
}

export const printableVisualCards: PrintableVisualCard[] = [
  {
    id: 'card-vacunacion',
    title: 'Calendario de Vacunación y Vacunatorio',
    category: 'Programa Vacun-Acción · 100% Gratuito',
    subtitle: 'Todas las vacunas del Calendario Nacional se aplican sin turno previo.',
    colorKey: 'emerald',
    keyPoints: [
      'Recién nacidos y bebés (2, 4, 6 y 12 meses): llevar Libreta de Salud y carnet en cada visita.',
      'Ingreso escolar (5 años) y 11 años: Triple Bacteriana, Polio, Triple Viral, VPH y Meningococo.',
      'Embarazadas: Triple Bacteriana Acelular (desde semana 20), Antigripal y VSR según indicación.',
      'Adultos mayores y crónicos: Antigripal anual, Antineumocócica y refuerzo Doble Adultos cada 10 años.',
      'Horario en el Hospital: Lunes a viernes de 08:00 a 17:00 hs (también en todos los CAPS rurales).',
    ],
    importantNote: 'Nunca se pierde un esquema: aunque te falte el carnet físico, el personal consulta el sistema provincial.',
  },
  {
    id: 'card-hta-diabetes',
    title: 'Esquema Visual: Presión Alta (HTA) y Diabetes',
    category: 'Corazón Saludable y Stop Diabetes · Consultorio ECNT',
    subtitle: 'Cuidados diarios simples en casa para evitar complicaciones del corazón, vista y pies.',
    colorKey: 'rose',
    keyPoints: [
      'Tomá tu medicación todos los días a la misma hora, aunque te sientas bien. Nunca la dejes sin avisar al médico.',
      'Menos sal en la comida: usá limón, orégano, laurel o pimentón; evitá calditos, fiambres y salero en la mesa.',
      'Tomá agua segura en lugar de gaseosas o jugos con azúcar y llená medio plato con verduras de estación.',
      'Revisá tus pies todas las noches (ampollas, lastimaduras o enrojecimiento) y usá calzado cómodo sin caminar descalzo.',
      'Guardia Urgente si tenés: dolor de pecho, falta de aire, dolor de cabeza muy fuerte, visión borrosa o sudor frío.',
    ],
    importantNote: 'Controles en el Hospital (Consultorio ECNT: Lun, Mié y Vie con Dr. Jorge Acosta y Equipo) y en tu CAPS rural.',
  },
  {
    id: 'card-pap-laboratorio',
    title: 'Preparación para Control de PAP y Laboratorio',
    category: 'Prevención Cáncer Cervicouterino y Estudios Bioquímicos',
    subtitle: 'Requisitos sencillos para que tus estudios salgan bien en la primera visita.',
    colorKey: 'sky',
    keyPoints: [
      'Control de PAP (Papanicolaou): no estar menstruando, evitar relaciones sexuales, óvulos o duchas vaginales 48 horas antes.',
      'Dónde hacerse el PAP: Consultorio de Obstetricia (Lun a Vie 07:00 a 19:00 hs), Ginecología o CAPS rurales.',
      'Análisis de sangre (Laboratorio): ir en ayunas de 8 a 12 horas (podés tomar agua común) de Lun a Vie de 07:00 a 09:30 hs.',
      'Test rápido de VIH y Sífilis: NO necesita ayuno ni orden médica. Lunes a viernes de 08:00 a 12:00 hs (resultado en 15 min).',
      'Llevá siempre tu DNI físico o del celular y pedidos médicos anteriores.',
    ],
    importantNote: 'Consultá las fechas actualizadas de operativos y resultados del PAP en nuestra carpeta oficial.',
    externalDriveUrl: 'https://drive.google.com/drive/folders/1k7h8g5pC-h6iY2mP3oK4cT_8X8lM0p-o',
    externalDriveLabel: 'Ver calendario de PAP en Google Drive',
  },
  {
    id: 'card-alacran-dengue',
    title: 'Recordatorio: Alacranismo y Prevención del Dengue',
    category: 'Cuidados del Hogar en La Cocha y Zonas Rurales',
    subtitle: 'Qué hacer en los primeros minutos ante una picadura y cómo eliminar criaderos.',
    colorKey: 'amber',
    keyPoints: [
      'Ante picadura de alacrán: aplicá hielo envuelto en un paño sobre la zona y andá de inmediato a la Guardia 24 hs.',
      'NUNCA cortes la piel, no chupes el veneno ni hagas torniquetes. En niños pequeños la consulta es URGENTE.',
      'Contra el Dengue: vaciá, cepillá y da vuelta baldes, cubiertas, floreros y bebederos de animales cada 3 días.',
      'Mantené el pasto corto, tapá tanques de agua y colocá tela metálica en rejillas y desagües.',
      'Si tenés fiebre y dolor detrás de los ojos, NO tomes Ibuprofeno ni Aspirina (solo Paracetamol indicado y líquido).',
    ],
    importantNote: 'Guardia 24 hs del Hospital Dr. Mario V. Stivala: Av. San Martín s/n · Teléfono directo: (03865) 498-120.',
  },
];

// ---------------------------------------------------------------------------
// REPOSITORIO DE EDUCACIÓN MÉDICA CONTINUA, PROTOCOLOS Y ATENEOS (MÓDULO 3)
// ---------------------------------------------------------------------------
export interface ClinicalProtocolItem {
  id: string;
  type: 'Protocolo Local' | 'Ateneo Clínico' | 'Devolución Comunitaria';
  title: string;
  area: string;
  summary: string;
  highlights: string[];
}

export const clinicalProtocolsAndAteneos: ClinicalProtocolItem[] = [
  {
    id: 'prot-triaje-msp',
    type: 'Protocolo Local',
    title: 'Protocolo de Triaje Hospitalario en 5 Niveles (MSP Tucumán)',
    area: 'Guardia Mayor 24 hs y Shockroom',
    summary:
      'Estandarización de la clasificación inicial de pacientes al ingreso a Guardia según gravedad clínica (Rojo, Naranja, Amarillo, Verde y Azul), articulada con el Consultorio de Demanda Espontánea.',
    highlights: [
      'Priorización inmediata de cuadros con riesgo vital sin orden de llegada.',
      'Derivación segura de Triaje Azul y Verde a Consultorio de Demanda Espontánea (Lun, Mié y Vie).',
    ],
  },
  {
    id: 'prot-alacranismo',
    type: 'Protocolo Local',
    title: 'Abordaje Rápido de Escorpionismo (Picadura de Alacrán) en Área Rural',
    area: 'Emergencias Pediátricas y Clínica Médica',
    summary:
      'Guía operativa para el reconocimiento temprano de signos sistémicos (vómitos, sudoración, taquicardia), indicación de suero antiescorpiónico y criterios de derivación al Hospital Regional de Concepción.',
    highlights: [
      'Atención prioritaria (Triaje Naranja/Rojo) en menores de 12 años.',
      'Articulación con ASS para prevención intradomiciliaria en parajes rurales.',
    ],
  },
  {
    id: 'ateneo-ecnt-rural',
    type: 'Ateneo Clínico',
    title: 'Ateneo PFO – UNT: Adherencia al Tratamiento en HTA y Diabetes en Parajes Rurales',
    area: 'Consultorio ECNT, CAPS y Pasantía Rural UNT',
    summary:
      'Análisis interdisciplinario de casos clínicos entre médicos de planta, enfermeros, nutricionista, psicóloga y pasantes de Medicina UNT para fortalecer el seguimiento domiciliario con el Programa Remediar.',
    highlights: [
      'Uso de planillas compartidas entre los 7 CAPS y el Hospital cabecera.',
      'Educación alimentaria culturalmente adaptada ("Rico y Sano").',
    ],
  },
  {
    id: 'devolucion-el-corte',
    type: 'Devolución Comunitaria',
    title: 'Devolución de Resultados: Relevamiento Sanitario y Talleres en Escuela El Corte y CAPS',
    area: 'Extensión Universitaria UNT y Salud Comunitaria',
    summary:
      'Presentación abierta a docentes, familias y Agentes Sociosanitarios de los hallazgos epidemiológicos sobre vacunación, nutrición infantil, prevención de adicciones y salud sexual en jóvenes.',
    highlights: [
      'Entrega de informes claros en escuelas y espacios vecinales como Salón Las Palmeras.',
      'Ajuste anual de rondas sanitarias según prioridades detectadas con la comunidad.',
    ],
  },
];

// ---------------------------------------------------------------------------
// APARTADO INVESTIGACIÓN: TRABAJOS EPIDEMIOLÓGICOS Y CARPETA DE GOOGLE DRIVE
// ---------------------------------------------------------------------------
// INSTRUCCIONES PARA CONECTAR GOOGLE DRIVE:
// 1. Subí las imágenes o láminas (en formato hoja A4 vertical) a una carpeta pública de Google Drive.
// 2. Pegá el enlace completo en `driveFolderUrl` (y/o el ID de carpeta en `driveFolderId`).
//    Ejemplo:
//      driveFolderUrl: 'https://drive.google.com/drive/folders/1AbCdEfGhIjKlMnOpQrStUvWxYz',
//      driveFolderId: '1AbCdEfGhIjKlMnOpQrStUvWxYz',
// 3. Opcional: si querés listar enlaces directos individuales mientras tanto, podés agregarlos en `driveImageLinks`.
// Mientras `driveFolderUrl` y `driveFolderId` estén vacíos, el visor mostrará las láminas de respaldo locales.
// ---------------------------------------------------------------------------

export interface InvestigacionSlide {
  id: string;
  title: string;
  studyTopic: string;
  scope: string;
  imageUrl: string;
  caption: string;
  isFallback?: boolean;
}

export interface InvestigacionDriveConfig {
  sectionTitle: string;
  driveFolderUrl: string;
  driveFolderId: string;
  driveImageLinks: string[];
  placeholderSlides: InvestigacionSlide[];
}

export const investigationDriveConfig: InvestigacionDriveConfig = {
  sectionTitle: 'Investigación · Trabajos Epidemiológicos en la Zona',
  // ESPACIO PARA VINCULAR LA CARPETA DE GOOGLE DRIVE DE TRABAJOS EPIDEMIOLÓGICOS:
  driveFolderUrl: '', // Pegar aquí el enlace de la carpeta de Google Drive (ej: https://drive.google.com/drive/folders/...)
  driveFolderId: '',  // O pegar aquí el ID de la carpeta de Google Drive
  driveImageLinks: [
    // Opcional: podés pegar aquí enlaces individuales de imágenes mientras se configura la carpeta general
  ],
  placeholderSlides: [
    {
      id: 'inv-a4-01',
      title: 'Lámina 01 · Análisis de Situación de Salud (ASIS)',
      studyTopic: 'Vigilancia Epidemiológica Territorial',
      scope: 'Área Operativa La Cocha · Hospital y 7 CAPS Rurales',
      imageUrl: epiAsisSheetImg,
      caption:
        'Lámina de referencia (hoja A4 vertical): Análisis de situación sanitaria, distribución territorial de consultas y prioridades preventivas en el área operativa.',
      isFallback: true,
    },
    {
      id: 'inv-a4-02',
      title: 'Lámina 02 · Pesquisa Cardiovascular y Metabólica',
      studyTopic: 'Enfermedades Crónicas No Transmisibles',
      scope: 'Parajes Rurales y Controles en Terreno · PFO UNT',
      imageUrl: epiCardioSheetImg,
      caption:
        'Lámina de referencia (hoja A4 vertical): Relevamiento de presión arterial, factores de riesgo metabólico y adherencia al seguimiento en población rural.',
      isFallback: true,
    },
    {
      id: 'inv-a4-03',
      title: 'Lámina 03 · Cobertura Preventiva y Salud Comunitaria',
      studyTopic: 'Inmunizaciones y Prevención Vectorial',
      scope: 'Rondas Sanitarias y Escuelas de La Cocha',
      imageUrl: epiRuralSheetImg,
      caption:
        'Lámina de referencia (hoja A4 vertical): Resultados de jornadas de inmunización, prevención vectorial y devolución comunitaria en territorio.',
      isFallback: true,
    },
  ],
};



