import { Link } from 'react-router-dom'

export function LandingPage() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      {/* Teal medical cross */}
      <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#063354]">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0FB5AE"
          strokeWidth="2.5"
          className="h-8 w-8"
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
        </svg>
      </div>

      <span className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#0FB5AE]">
        Suyay Clinic
      </span>

      <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-tight text-[#0F1E2D] sm:text-5xl">
        Atención médica confiable, humana y organizada
      </h1>

      <p className="mt-4 max-w-lg text-lg leading-relaxed text-[#4A6580]">
        En Suyay Clinic conectamos a pacientes, médicos y servicios de salud en una
        plataforma moderna, segura y fácil de usar.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/request-appointment"
          className="rounded-xl bg-[#063354] px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#042A4B]"
        >
          Pedir una cita
        </Link>
        <Link
          to="/login"
          className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-[#063354] shadow-sm transition hover:bg-slate-50"
        >
          Iniciar sesión
        </Link>
      </div>

      <p className="mt-12 text-xs text-[#94A3B8]">
        Landing page completa — en desarrollo como módulo independiente
      </p>
    </div>
  )
}
