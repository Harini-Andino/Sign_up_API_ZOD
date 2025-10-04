import { z } from 'zod';

export const signupSchema = z
  .object({
    name: z.string(),
    username: z.string(),
    email: z.string().email({ message: 'Invalid email address' }),
    password: z
      .string()
      .min(8, { message: 'Password must be at least 8 characters' })
      .regex(/(?=.*[A-Z])/, { message: 'Must contain at least one uppercase letter' })
      .regex(/(?=.*[a-z])/, { message: 'Must contain at least one lowercase letter' })
      .regex(/(?=.*\d)/, { message: 'Must contain at least one number' })
      .regex(/(?=.*[@$!%*?&])/, { message: 'Must contain at least one special character' }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });
