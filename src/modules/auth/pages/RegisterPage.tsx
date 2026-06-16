import { useState } from 'react';
import {
  SuyayLogo,
  AuthContainer,
  SectionHeading,
  FormField,
  SelectField,
  DateFieldGroup,
  CaptchaField,
  PrimaryButton,
  TextLink,
  InfoBox,
  Divider,
} from '@/modules/auth/components/AuthShared';

// ─── Types ────────────────────────────────────────────────────────────────────

type Step = 1 | 2 | 3;

const STEP_LABELS: Record<Step, string> = {
  1: 'Información del paciente',
  2: 'Configuración de cuenta',
  3: 'Verificación de correo',
};

const SECURITY_QUESTIONS = [
  '¿Cuál es el nombre de tu primera mascota?',
  '¿En qué ciudad naciste?',
  '¿Cuál es el apellido de soltera de tu madre?',
  '¿Cuál fue el nombre de tu escuela primaria?',
  '¿Cuál es el nombre de tu mejor amigo de la infancia?',
  '¿Cuál es tu película favorita?',
];

// ─── Step indicator ───────────────────────────────────────────────────────────

function StepIndicator({ current }: { current: Step }) {
  const total = 3;
  return (
    <div className="mb-7">
      <div className="flex justify-between items-baseline mb-2">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
          Paso {current} de {total}
        </p>
        <p className="text-xs text-slate-400">{STEP_LABELS[current]}</p>
      </div>
      <div className="h-0.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-700 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${(current / total) * 100}%` }}
        />
      </div>
    </div>
  );
}

// ─── Step 1: Patient information ──────────────────────────────────────────────

function StepPatientInfo({ onNext }: { onNext: () => void }) {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-slate-900 mb-2">
          Crea tu Cuenta
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Para acceder a los servicios en línea de Suyay Clinic, crea una cuenta
          personal. Toda la información será tratada de forma segura y
          confidencial.
        </p>
      </div>

      <SectionHeading>Ingrese la información del paciente</SectionHeading>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
        <div className="sm:col-span-2">
          <FormField
            label="Correo electrónico principal"
            type="email"
            placeholder="ejemplo@correo.com"
            autoComplete="email"
            hint="Este correo se usará para activar tu cuenta y recibir notificaciones importantes."
          />
        </div>

        <FormField
          label="Primer nombre"
          type="text"
          placeholder="Ej: María"
          autoComplete="given-name"
        />

        <FormField
          label="Segundo nombre"
          type="text"
          placeholder="Ej: Elena"
          autoComplete="additional-name"
          optional
        />

        <div className="sm:col-span-2">
          <FormField
            label="Apellidos"
            type="text"
            placeholder="Ej: García Rodríguez"
            autoComplete="family-name"
          />
        </div>

        <div className="sm:col-span-2">
          <DateFieldGroup />
        </div>
      </div>

      <CaptchaField />

      <div className="flex items-center justify-between mt-1">
        <TextLink to="/auth/login">
          ¿Ya tienes una cuenta? Inicia sesión
        </TextLink>
        <PrimaryButton fullWidth={false} onClick={onNext}>
          Continuar
        </PrimaryButton>
      </div>
    </>
  );
}

// ─── Step 2: Account configuration ───────────────────────────────────────────

function StepAccountSetup({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-slate-900 mb-1">
          Crea tu Cuenta
        </h1>
      </div>

      <SectionHeading>Configurar el perfil de su cuenta</SectionHeading>

      {/* Content narrowed within the wide container for readability */}
      <div className="max-w-sm">
        <FormField
          label="Nombre de usuario"
          type="text"
          placeholder="Ej: mgarcia2024"
          autoComplete="username"
          hint="Entre 6 y 20 caracteres. Solo letras, números y guiones bajos. Sin espacios ni caracteres especiales."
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
              {showPassword ? 'Ocultar' : 'Mostrar'}
            </button>
          </div>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Crea una contraseña segura"
            autoComplete="new-password"
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          />
          <p className="mt-1 text-xs text-slate-500 leading-relaxed">
            Mínimo 8 caracteres. Debe incluir al menos una letra mayúscula, una
            minúscula y un número.
          </p>
        </div>

        <FormField
          label="Repite la contraseña"
          type="password"
          placeholder="Confirma tu contraseña"
          autoComplete="new-password"
        />

        <SelectField
          label="Pregunta recordatoria"
          placeholder="Selecciona una pregunta"
          defaultValue=""
        >
          {SECURITY_QUESTIONS.map((q) => (
            <option key={q} value={q}>
              {q}
            </option>
          ))}
        </SelectField>

        <FormField
          label="Respuesta recordatoria"
          type="text"
          placeholder="Ingresa tu respuesta"
          hint="La respuesta no distingue entre mayúsculas y minúsculas."
        />
      </div>

      <div className="flex items-center justify-between mt-2">
        <button
          type="button"
          onClick={onBack}
          className="text-sm text-slate-500 hover:text-slate-700 focus:outline-none transition-colors"
        >
          ← Paso anterior
        </button>
        <PrimaryButton fullWidth={false} onClick={onNext}>
          Continuar
        </PrimaryButton>
      </div>
    </>
  );
}

// ─── Step 3: Email confirmation ───────────────────────────────────────────────

function StepConfirmation() {
  return (
    <>
      <h1 className="text-xl font-semibold text-slate-900 mb-4">
        ¡Gracias! Ahora revisa tu correo electrónico
      </h1>

      <p className="text-sm text-slate-600 leading-relaxed mb-4">
        Hemos enviado un correo electrónico a la dirección que registraste.
        Revisa tu bandeja de entrada y sigue las instrucciones para activar tu
        cuenta en Suyay Clinic.
      </p>

      <p className="text-sm text-slate-600 leading-relaxed mb-5">
        Si no encuentras el correo, revisa tu carpeta de{' '}
        <strong className="text-slate-700 font-medium">
          spam o correo no deseado
        </strong>
        . Puede tardar unos minutos en llegar.
      </p>

      <InfoBox title="Importante" variant="alert">
        Debes hacer clic en el enlace de activación incluido en el correo para
        terminar la configuración de tu cuenta. Sin este paso, no podrás acceder
        al portal del paciente.
      </InfoBox>

      <Divider />

      <p className="text-sm text-slate-500 text-center">
        ¿Ya activaste tu cuenta?{' '}
        <TextLink to="/auth/login">Inicia sesión aquí</TextLink>
      </p>
    </>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function RegisterPage() {
  const [step, setStep] = useState<Step>(1);

  const goNext = () => setStep((s) => (s < 3 ? ((s + 1) as Step) : s));
  const goBack = () => setStep((s) => (s > 1 ? ((s - 1) as Step) : s));

  return (
    <>
      <SuyayLogo />
      <AuthContainer wide>
        <StepIndicator current={step} />
        {step === 1 && <StepPatientInfo onNext={goNext} />}
        {step === 2 && <StepAccountSetup onNext={goNext} onBack={goBack} />}
        {step === 3 && <StepConfirmation />}
      </AuthContainer>
    </>
  );
}
