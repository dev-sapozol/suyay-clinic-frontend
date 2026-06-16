import { z } from 'zod'

export const loginSchema = z.object({
  email: z
    .string({ required_error: 'El correo electrónico es requerido.' })
    .min(1, 'El correo electrónico es requerido.')
    .email('Ingresa un correo electrónico válido.'),

  password: z
    .string({ required_error: 'La contraseña es requerida.' })
    .min(1, 'La contraseña es requerida.')
    .min(8, 'La contraseña debe tener al menos 8 caracteres.'),
})

export type LoginSchema = z.infer<typeof loginSchema>
