import {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react';

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}

export const SuyayLogo = () => (
  <div className="text-center pt-8 mb-8">
    <p className="text-3xl font-bold tracking-[0.18em] text-slate-950 uppercase leading-tight">
      SUYAY
      <br />
      CLINIC
    </p>
  </div>
);

interface AuthContainerProps {
  children: ReactNode;
  wide?: boolean;
}

export const AuthContainer = ({ children, wide = false }: AuthContainerProps) => (
  <div className={cn('mx-auto w-full', wide ? 'max-w-2xl' : 'max-w-md')}>
    <div className="bg-white border border-slate-200 rounded-lg px-8 py-9 sm:px-10">
      {children}
    </div>
  </div>
);

export const SectionHeading = ({ children }: { children: ReactNode }) => (
  <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-5 pb-2 border-b border-slate-200">
    {children}
  </h2>
);

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  required?: boolean;
}

export const FormField = ({
  label,
  hint,
  error,
  optional,
  required,
  className,
  ...props
}: FormFieldProps) => (
  <div className="mb-5">
    <label className="block text-sm font-medium text-slate-700 mb-1">
      {label}
      {required && <span className="text-red-600 ml-0.5">*</span>}
      {optional && (
        <span className="text-slate-400 font-normal ml-1.5">(opcional)</span>
      )}
    </label>
    <input
      className={cn(
        'w-full border rounded px-3 py-2 text-sm text-slate-900',
        'placeholder:text-slate-400',
        'focus:outline-none focus:ring-1',
        error
          ? 'border-red-400 focus:border-red-500 focus:ring-red-400'
          : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600',
        className,
      )}
      {...props}
    />
    {hint && !error && (
      <p className="mt-1 text-xs text-slate-500 leading-relaxed">{hint}</p>
    )}
    {error && (
      <p className="mt-1 text-xs text-red-600">{error}</p>
    )}
  </div>
);

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  hint?: string;
  error?: string;
  placeholder?: string;
}

export const SelectField = ({
  label,
  hint,
  error,
  placeholder,
  children,
  className,
  ...props
}: SelectFieldProps) => (
  <div className="mb-5">
    <label className="block text-sm font-medium text-slate-700 mb-1">
      {label}
    </label>
    <select
      className={cn(
        'w-full border rounded px-3 py-2 text-sm text-slate-900 bg-white',
        'focus:outline-none focus:ring-1',
        error
          ? 'border-red-400 focus:border-red-500 focus:ring-red-400'
          : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600',
        className,
      )}
      {...props}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {children}
    </select>
    {hint && !error && (
      <p className="mt-1 text-xs text-slate-500">{hint}</p>
    )}
    {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
  </div>
);

export const DateFieldGroup = () => (
  <div className="mb-5">
    <label className="block text-sm font-medium text-slate-700 mb-1">
      Fecha de nacimiento
    </label>
    <div className="flex items-center gap-2">
      <input
        type="text"
        inputMode="numeric"
        placeholder="DD"
        maxLength={2}
        className="w-14 border border-slate-300 rounded px-2 py-2 text-sm text-slate-900 text-center focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
      />
      <span className="text-slate-400 text-sm">/</span>
      <input
        type="text"
        inputMode="numeric"
        placeholder="MM"
        maxLength={2}
        className="w-14 border border-slate-300 rounded px-2 py-2 text-sm text-slate-900 text-center focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
      />
      <span className="text-slate-400 text-sm">/</span>
      <input
        type="text"
        inputMode="numeric"
        placeholder="AAAA"
        maxLength={4}
        className="w-20 border border-slate-300 rounded px-2 py-2 text-sm text-slate-900 text-center focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
      />
    </div>
    <p className="mt-1 text-xs text-slate-500">Formato: DD / MM / AAAA</p>
  </div>
);

export const CaptchaField = () => (
  <div className="mb-6 border border-slate-300 rounded px-4 py-3 flex items-center gap-3 w-fit bg-slate-50">
    <input
      type="checkbox"
      id="not-robot"
      className="w-4 h-4 rounded border-slate-400 text-blue-700 focus:ring-blue-600"
    />
    <label htmlFor="not-robot" className="text-sm text-slate-700 select-none">
      No soy un robot
    </label>
  </div>
);

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  fullWidth?: boolean;
}

export const PrimaryButton = ({
  children,
  fullWidth = true,
  className,
  ...props
}: PrimaryButtonProps) => (
  <button
    type="button"
    className={cn(
      'bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white',
      'text-sm font-medium py-2.5 px-6 rounded',
      'transition-colors duration-150',
      'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      fullWidth ? 'w-full' : '',
      className,
    )}
    {...props}
  >
    {children}
  </button>
);

interface TextLinkProps {
  children: ReactNode;
  to: string;
}

export const TextLink = ({ children, to }: TextLinkProps) => (
  <a
    href={to}
    className="text-sm text-blue-700 hover:underline focus:outline-none focus:underline"
  >
    {children}
  </a>
);

interface InfoBoxProps {
  title: string;
  children: ReactNode;
  variant?: 'alert' | 'neutral';
}

export const InfoBox = ({
  title,
  children,
  variant = 'neutral',
}: InfoBoxProps) => (
  <div
    className={cn(
      'border rounded p-4',
      variant === 'alert'
        ? 'border-red-200 bg-red-50'
        : 'border-slate-200 bg-slate-50',
    )}
  >
    <p
      className={cn(
        'text-sm font-semibold mb-1',
        variant === 'alert' ? 'text-red-700' : 'text-slate-800',
      )}
    >
      {title}
    </p>
    <p className="text-sm text-slate-600 leading-relaxed">{children}</p>
  </div>
);

export const Divider = () => (
  <hr className="border-t border-slate-200 my-5" />
);
