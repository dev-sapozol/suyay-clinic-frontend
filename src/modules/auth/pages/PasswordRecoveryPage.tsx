import {
  SuyayLogo,
  AuthContainer,
  PrimaryButton,
  TextLink,
  Divider,
} from '@/modules/auth/components/AuthShared';

export default function PasswordRecoveryPage() {
  return (
    <>
      <SuyayLogo />

      <AuthContainer>
        {/* Header */}
        <h1 className="text-base font-semibold text-slate-900 mb-3 leading-snug">
          Ingresa tu dirección de correo electrónico
        </h1>

        <p className="text-sm text-slate-600 leading-relaxed mb-6">
          Te enviaremos un correo con tu nombre de usuario y un enlace para
          actualizar tu contraseña. Revisa tu bandeja de entrada tras enviar
          el formulario.
        </p>

        {/* Required label */}
        <p className="text-xs text-red-600 mb-4">
          <span className="font-semibold">*</span> Obligatorio
        </p>

        {/* Email field */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Correo electrónico{' '}
            <span className="text-red-600" aria-hidden="true">
              *
            </span>
          </label>
          <input
            type="email"
            placeholder="johndoe@domain.com"
            autoComplete="email"
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          />
          <p className="mt-1 text-xs text-slate-500">
            Formato: johndoe@domain.com
          </p>
        </div>

        <PrimaryButton>Continuar</PrimaryButton>

        {/* Back link */}
        <Divider />
        <div className="text-center">
          <TextLink to="/auth/login">← Volver al inicio de sesión</TextLink>
        </div>
      </AuthContainer>
    </>
  );
}
