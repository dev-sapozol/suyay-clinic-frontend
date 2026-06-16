import { createBrowserRouter } from 'react-router-dom'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { DashboardLayout } from '@/components/layout/DashboardLayout'

import { ProtectedRoute } from './ProtectedRoute'
import { LandingPage } from '../modules/landing/pages/LandingPage'

import LoginPage from '@/modules/auth/pages/LoginPage'
import RegisterPage from '@/modules/auth/pages/RegisterPage'
import PasswordRecoveryPage from '@/modules/auth/pages/PasswordRecoveryPage'

import { DashboardPage } from '../modules/dashboard/pages/DashboardPage'

function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-8 text-center">
      <p className="font-serif text-8xl font-semibold text-[#E2E8F0]">404</p>
      <h1 className="font-serif text-2xl font-semibold text-[#0F1E2D]">
        Página no encontrada
      </h1>
      <p className="max-w-sm text-sm text-[#4A6580]">
        La ruta que intentas acceder no existe. Verifica la dirección o regresa al inicio.
      </p>
      <a
        href="/"
        className="mt-2 rounded-xl bg-[#063354] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#042A4B]"
      >
        Regresar al inicio
      </a>
    </div>
  )
}

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      {
        path: '/',
        element: <LandingPage />,
      },

      { path: '/medical-attention', element: <LandingPage /> },
      { path: '/medical-attention/patient', element: <LandingPage /> },
      { path: '/request-appointment', element: <LandingPage /> },
      { path: '/request-appointment/new-patient', element: <LandingPage /> },
      { path: '/request-appointment/referring-doctor', element: <LandingPage /> },
      { path: '/locations', element: <LandingPage /> },
      { path: '/patient-and-visitor-guide', element: <LandingPage /> },
      { path: '/library-health', element: <LandingPage /> },
      { path: '/medical-professionals', element: <LandingPage /> },
      { path: '/research-education', element: <LandingPage /> },
    ],
  },

  {
    element: <AuthLayout />,
    children: [
      {
        path: 'auth/register',
        element: <RegisterPage />,
      },
      {
        path: 'auth/login',
        element: <LoginPage />,
      },
      {
        path: 'auth/recovery/request',
        element: <PasswordRecoveryPage />,
      },
    ],
  },

  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: '/dashboard', element: <DashboardPage /> },

          { path: '/dashboard/patients', element: <DashboardPage /> },
          { path: '/dashboard/doctors', element: <DashboardPage /> },
          { path: '/dashboard/appointments', element: <DashboardPage /> },
          { path: '/dashboard/medical-records', element: <DashboardPage /> },
          { path: '/dashboard/prescriptions', element: <DashboardPage /> },
          { path: '/dashboard/laboratory', element: <DashboardPage /> },
          { path: '/dashboard/telemedicine', element: <DashboardPage /> },
          { path: '/dashboard/sign-language-ai', element: <DashboardPage /> },
          { path: '/dashboard/documents', element: <DashboardPage /> },
          { path: '/dashboard/admissions', element: <DashboardPage /> },
          { path: '/dashboard/billings', element: <DashboardPage /> },
          { path: '/dashboard/forms', element: <DashboardPage /> },
          { path: '/dashboard/care-plans', element: <DashboardPage /> },
          { path: '/dashboard/buildings', element: <DashboardPage /> },
          { path: '/dashboard/audit', element: <DashboardPage /> },
        ],
      },
    ],
  },

  {
    element: <PublicLayout />,
    children: [{ path: '*', element: <NotFoundPage /> }],
  },
])
