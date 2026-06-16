/**
 * PublicLayout.tsx — Layout for Public (Unauthenticated) Pages
 *
 * Wraps the public landing, medical-attention, locations, etc. pages.
 * Provides the PublicNavbar at the top and a footer at the bottom.
 * The navbar is stubbed for now — it will be built as part of the
 * Landing module. The footer is a placeholder until the Landing spec
 * is fully implemented.
 */

import { Outlet } from 'react-router-dom'

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Public navbar — placeholder until Landing module is built */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="container-app flex h-16 items-center justify-between">
          {/* Logo placeholder */}
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#063354]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M12 2v20M2 12h20" />
              </svg>
            </span>
            <span className="font-serif text-lg font-semibold text-[#063354]">Suyay Clinic</span>
          </div>

          {/* Nav items placeholder */}
          <nav className="hidden items-center gap-6 md:flex">
            <span className="text-sm text-slate-500">Navbar — próximamente en módulo Landing</span>
          </nav>

          {/* CTA buttons placeholder */}
          <div className="flex items-center gap-3">
            <a
              href="/login"
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-[#063354] transition hover:bg-slate-50"
            >
              Iniciar sesión
            </a>
            <a
              href="/request-appointment"
              className="rounded-xl bg-[#063354] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#042A4B]"
            >
              Pedir una cita
            </a>
          </div>
        </div>
      </header>

      {/* Page content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer placeholder */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="container-app">
          <p className="text-center text-sm text-slate-500">
            © {new Date().getFullYear()} Suyay Clinic. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
