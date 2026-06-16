export interface NavSubItem {
  label: string
  description: string
  href: string
  disabled: boolean
}

export interface NavItem {
  label: string
  href: string
  children: NavSubItem[]
}

export const PUBLIC_NAV_ITEMS: NavItem[] = [
  {
    label: 'Atención médica',
    href: '/medical-attention',
    children: [
      {
        label: 'Atención médica al paciente',
        description: 'Conoce nuestros servicios y especialidades médicas.',
        href: '/medical-attention/patient',
        disabled: false,
      },
      {
        label: 'Pedir una cita',
        description: 'Inicia una solicitud para programar tu atención médica.',
        href: '/request-appointment',
        disabled: false,
      },
      {
        label: 'Ubicaciones',
        description: 'Encuentra nuestras sedes y canales de atención.',
        href: '/locations',
        disabled: false,
      },
      {
        label: 'Guía para pacientes y visitantes',
        description: 'Revisa información útil antes de tu atención.',
        href: '/patient-and-visitor-guide',
        disabled: false,
      },
    ],
  },
  {
    label: 'Biblioteca de la salud',
    href: '/library-health',
    children: [
      {
        label: 'Recursos de salud',
        description: 'Material educativo para pacientes y familias.',
        href: '#',
        disabled: true,
      },
      {
        label: 'Educación médica continua',
        description: 'Programas de actualización para profesionales.',
        href: '#',
        disabled: true,
      },
      {
        label: 'Revistas y publicaciones',
        description: 'Artículos, boletines y publicaciones clínicas.',
        href: '#',
        disabled: true,
      },
      {
        label: 'Laboratorio de Suyay Clinic',
        description: 'Información sobre servicios de laboratorio.',
        href: '#',
        disabled: true,
      },
    ],
  },
  {
    label: 'Para profesionales médicos',
    href: '/medical-professionals',
    children: [
      {
        label: 'Investigación en Suyay Clinic',
        description: 'Conoce nuestras líneas futuras de investigación médica.',
        href: '#',
        disabled: true,
      },
      {
        label: 'Centros y programas',
        description: 'Información sobre programas clínicos especializados.',
        href: '#',
        disabled: true,
      },
      {
        label: 'Ensayos clínicos',
        description: 'Próximamente: estudios clínicos y convocatorias.',
        href: '#',
        disabled: true,
      },
      {
        label: 'Profesores de investigación',
        description: 'Equipo académico y profesional de investigación.',
        href: '#',
        disabled: true,
      },
    ],
  },
  {
    label: 'Investigación y educación',
    href: '/research-education',
    children: [
      {
        label: 'Facultad de Medicina y Ciencias de Suyay Clinic',
        description: 'Formación académica e investigación médica.',
        href: '#',
        disabled: true,
      },
      {
        label: 'Escuela de Medicina Alix en Suyay Clinic',
        description: 'Programa académico médico en desarrollo.',
        href: '#',
        disabled: true,
      },
      {
        label: 'Escuela de Ciencias de la Salud en Suyay Clinic',
        description: 'Formación en ciencias de la salud.',
        href: '#',
        disabled: true,
      },
    ],
  },
]

// ── Dashboard sidebar navigation (private modules) ───────────────────────────

export interface SidebarItem {
  label: string
  href: string
  icon: string
  roles: string[]
}

export const DASHBOARD_SIDEBAR_ITEMS: SidebarItem[] = [
  {
    label: 'Panel principal',
    href: '/dashboard',
    icon: 'LayoutDashboard',
    roles: ['ADMIN', 'DOCTOR', 'NURSE', 'PATIENT'],
  },
  {
    label: 'Pacientes',
    href: '/dashboard/patients',
    icon: 'Users',
    roles: ['ADMIN', 'DOCTOR', 'NURSE'],
  },
  { label: 'Médicos', href: '/dashboard/doctors', icon: 'Stethoscope', roles: ['ADMIN'] },
  {
    label: 'Citas',
    href: '/dashboard/appointments',
    icon: 'CalendarDays',
    roles: ['ADMIN', 'DOCTOR', 'NURSE', 'PATIENT'],
  },
  {
    label: 'Historial clínico',
    href: '/dashboard/medical-records',
    icon: 'ClipboardList',
    roles: ['ADMIN', 'DOCTOR'],
  },
  {
    label: 'Recetas médicas',
    href: '/dashboard/prescriptions',
    icon: 'Pill',
    roles: ['ADMIN', 'DOCTOR', 'PATIENT'],
  },
  {
    label: 'Laboratorio',
    href: '/dashboard/laboratory',
    icon: 'FlaskConical',
    roles: ['ADMIN', 'DOCTOR', 'NURSE'],
  },
  {
    label: 'Telemedicina',
    href: '/dashboard/telemedicine',
    icon: 'Video',
    roles: ['ADMIN', 'DOCTOR', 'PATIENT'],
  },
  {
    label: 'Lengua de señas IA',
    href: '/dashboard/sign-language-ai',
    icon: 'Accessibility',
    roles: ['ADMIN', 'DOCTOR', 'PATIENT'],
  },
  {
    label: 'Documentos',
    href: '/dashboard/documents',
    icon: 'FileText',
    roles: ['ADMIN', 'DOCTOR', 'NURSE', 'PATIENT'],
  },
  {
    label: 'Admisiones',
    href: '/dashboard/admissions',
    icon: 'BedDouble',
    roles: ['ADMIN', 'NURSE'],
  },
  { label: 'Facturación', href: '/dashboard/billings', icon: 'Receipt', roles: ['ADMIN', 'NURSE'] },
  {
    label: 'Formularios',
    href: '/dashboard/forms',
    icon: 'FormInput',
    roles: ['ADMIN', 'DOCTOR', 'NURSE', 'PATIENT'],
  },
  {
    label: 'Planes de cuidado',
    href: '/dashboard/care-plans',
    icon: 'HeartPulse',
    roles: ['ADMIN', 'DOCTOR', 'PATIENT'],
  },
  { label: 'Edificios / sedes', href: '/dashboard/buildings', icon: 'Building2', roles: ['ADMIN'] },
  { label: 'Auditoría', href: '/dashboard/audit', icon: 'ShieldCheck', roles: ['ADMIN'] },
]
