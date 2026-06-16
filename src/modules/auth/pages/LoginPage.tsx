import { useState } from 'react';
import {
  SuyayLogo,
  AuthContainer,
  FormField,
  PrimaryButton,
  TextLink,
  Divider,
} from '@/modules/auth/components/AuthShared';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <SuyayLogo />

      <AuthContainer>
        {/* Header */}
        <div className="text-center mb-7">
          <h1 className="text-lg font-semibold text-slate-900 leading-snug mb-1">
            Una cuenta para todos los servicios de Suyay&nbsp;Clinic
          </h1>
          <p className="text-sm text-slate-500">
            Iniciar sesión para el portal del paciente
          </p>
        </div>

        {/* Form */}
        <div>
          <FormField
            label="Nombre de usuario"
            type="text"
            placeholder="Ingresa tu nombre de usuario"
            autoComplete="username"
          />

          <div className="mb-5">
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium text-slate-700">
                Contraseña
              </label>
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="text-xs text-blue-700 hover:underline focus:outline-none"
              >
                {showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              </button>
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Ingresa tu contraseña"
              autoComplete="current-password"
              className="w-full border border-slate-300 rounded px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
            />
          </div>

          <PrimaryButton>Iniciar sesión</PrimaryButton>
        </div>

        {/* Secondary actions */}
        <Divider />
        <div className="flex flex-col items-center gap-2.5">
          <TextLink to="/auth/register">Crea tu cuenta</TextLink>
          <TextLink to="/auth/recovery/request">
            Necesito ayuda para iniciar sesión
          </TextLink>
        </div>
      </AuthContainer>
    </>
  );
}
