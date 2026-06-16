import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { isAxiosError } from 'axios'
import { authService } from '../services/auth.service'
import { loginSchema, type LoginSchema } from '../schemas/login.schema'
import { AUTH_ERRORS, REDIRECT_PARAM } from '../constants/auth.constants'
import { useAuthStore } from '@/store/auth.store'
import { getDefaultRedirect } from '@/constants/permissions'
import type { ApiErrorResponse } from '@/types/global.types'

export function useLogin() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const setAuth = useAuthStore((s) => s.setAuth)

  // Server-side error displayed as an Alert above the form.
  // Distinct from field-level errors, which react-hook-form manages itself.
  const [serverError, setServerError] = useState<string | null>(null)

  // react-hook-form wired to the Zod schema.
  // mode: 'onBlur' means fields validate when the user leaves them,
  // giving immediate feedback without interrupting typing mid-word.
  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = async (data: LoginSchema) => {
    // Clear any previous server error before a new attempt
    setServerError(null)

    try {
      const response = await authService.login(data)

      // Persist user + token in the Zustand store (and localStorage via persist)
      setAuth(response.user, response.accessToken)

      // Determine where to send the user after login:
      // Priority 1 — the page they originally tried to reach (if any)
      // Priority 2 — the default landing page for their role
      const redirectTo = searchParams.get(REDIRECT_PARAM)
      const fallback = getDefaultRedirect(response.user.roles)

      navigate(redirectTo ?? fallback, { replace: true })
    } catch (error) {
      // Translate the HTTP error into a user-facing message
      if (isAxiosError(error)) {
        const status = error.response?.status
        const apiMessage = (error.response?.data as ApiErrorResponse | undefined)?.message

        if (status === 401) {
          setServerError(AUTH_ERRORS.INVALID_CREDENTIALS)
        } else if (status === 403) {
          setServerError(AUTH_ERRORS.ACCOUNT_DISABLED)
        } else if (!error.response) {
          // No response at all — network failure, server is down, CORS, timeout
          setServerError(AUTH_ERRORS.NETWORK_ERROR)
        } else {
          // The server sent a message we can show, otherwise fall back to generic
          setServerError(apiMessage ?? AUTH_ERRORS.UNKNOWN)
        }
      } else {
        setServerError(AUTH_ERRORS.UNKNOWN)
      }
    }
  }

  return {
    /** Pass directly to <form onSubmit={handleSubmit}> */
    handleSubmit: form.handleSubmit(onSubmit),
    /** register('email'), register('password') — passed to <Input> */
    register: form.register,
    /** Field-level validation errors from Zod */
    errors: form.formState.errors,
    /** True while the API call is in flight — drives the button loading state */
    isLoading: form.formState.isSubmitting,
    /** Server-side error string to render in an <Alert> above the form */
    serverError,
    /** Lets the form clear the server error if the user starts typing again */
    clearServerError: () => setServerError(null),
  }
}
