import { useAuthStore, selectUser } from '@/store/auth.store'
import { ROLE_LABELS } from '@/constants/permissions'
import type { UserRole } from '@/types/global.types'

const PLACEHOLDER_METRICS = [
  { label: 'Citas de hoy', value: '—', hint: 'Módulo Citas en desarrollo' },
  { label: 'Pacientes registrados', value: '—', hint: 'Módulo Pacientes en desarrollo' },
  { label: 'Solicitudes pendientes', value: '—', hint: 'Módulo Admisiones en desarrollo' },
  { label: 'Documentos recientes', value: '—', hint: 'Módulo Documentos en desarrollo' },
]

export function DashboardPage() {
  const user = useAuthStore(selectUser)
  const primaryRole = (user?.roles?.[0] ?? 'PATIENT') as UserRole
  const roleLabel = ROLE_LABELS[primaryRole]

  return (
    <div className="animate-fade-in">
      {/* Page header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <h1 className="font-serif text-2xl font-semibold text-[#0F1E2D] sm:text-3xl">
            Panel principal
          </h1>
          {/* Role badge */}
          <span className="rounded-full bg-[#0FB5AE]/10 px-3 py-0.5 text-xs font-semibold text-[#0A736E]">
            {roleLabel}
          </span>
        </div>
        <p className="mt-1 text-sm text-[#4A6580]">
          Bienvenido
          {user ? `, ${user.firstname} ${user.lastname}` : ''}.{' '}
          Desde este espacio puedes acceder a los módulos disponibles según tu perfil.
        </p>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {PLACEHOLDER_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-[#4A6580]">
              {metric.label}
            </p>
            <p className="mt-2 font-serif text-4xl font-semibold text-[#0F1E2D]">
              {metric.value}
            </p>
            <p className="mt-1 text-xs text-[#94A3B8]">{metric.hint}</p>
          </div>
        ))}
      </div>

      {/* Placeholder state — shown while modules are being built */}
      <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F7F9FC]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.5"
            className="h-6 w-6"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
        </div>
        <h2 className="font-serif text-lg font-semibold text-[#0F1E2D]">
          Módulos en construcción
        </h2>
        <p className="mt-1 text-sm text-[#4A6580]">
          Usa el menú lateral para navegar entre los módulos disponibles para tu rol.
          <br />
          Cada sección se habilitará al completarse su implementación.
        </p>
      </div>
    </div>
  )
}
