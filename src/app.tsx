import { RouterProvider } from 'react-router-dom'
import { router } from '@/routes'

export default function App() {
  return (
    <RouterProvider
      router={router}
      fallbackElement={
        <div className="flex min-h-screen items-center justify-center bg-[#F7F9FC]">
          <div className="flex flex-col items-center gap-3">
            {/* Animated medical cross */}
            <div className="flex h-12 w-12 animate-pulse items-center justify-center rounded-xl bg-[#063354]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                className="h-6 w-6"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-sm text-[#4A6580]">Cargando Suyay Clinic…</p>
          </div>
        </div>
      }
    />
  )
}
