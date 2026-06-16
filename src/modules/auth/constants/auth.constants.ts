export const AUTH_ERRORS = {
  INVALID_CREDENTIALS: 'Correo o contraseña incorrectos. Por favor, verifica tus datos.',
  ACCOUNT_DISABLED: 'Tu cuenta ha sido desactivada. Contacta al administrador del sistema.',
  NETWORK_ERROR: 'No se pudo conectar con el servidor. Verifica tu conexión e intenta de nuevo.',

  UNKNOWN: 'Ocurrió un error inesperado. Por favor, intenta de nuevo en unos momentos.',
} as const

export const SESSION_EXPIRED_PARAM = 'session'
export const SESSION_EXPIRED_VALUE = 'expired'

export const REDIRECT_PARAM = 'redirect'

export const AUTH_ROUTES = {
  LOGIN: '/login',
  RECOVER_PASSWORD: '/recovery/request',
} as const
