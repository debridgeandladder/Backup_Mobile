import { z } from 'zod';
import { UserRole } from './user';

// Zod schemas
export const signupApiSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).regex(/[A-Z]/).regex(/[0-9]/),
  full_name: z.string().min(1),
  method: z.enum(['google', 'email']),
  role: z.enum([UserRole.SERVICE_USER, UserRole.SERVICE_PROVIDER, UserRole.ADMIN]).default(UserRole.SERVICE_USER),
  phone_number: z.string().optional(),
  profile_image_url: z.string().url().optional(),
});
export const providerSignupSchema = signupApiSchema.extend({
  bio: z.string().min(10).optional(),
});

export const loginApiSchema = z.object({
  email: z.string().email().optional(),
  phone_number: z.string().optional(),
  password: z.string().min(8).optional(),
  authProvider: z.enum(['google', 'email']).optional(),
}).refine((data) => Boolean(data.email || data.phone_number), {
  message: 'Either email or phone number is required',
});

export const refreshTokenApiSchema = z.object({
  refreshToken: z.string().min(1)
});

export const verifyEmailApiSchema = z.object({
  userId: z.string().min(1),
  otp: z.string().length(6)
});

export const requestPasswordResetApiSchema = z.object({
  email: z.string().email()
});

export const resetPasswordApiSchema = z.object({
  email: z.string().email(),
  otp: z.string().length(6),
  newPassword: z.string().min(8).regex(/[A-Z]/).regex(/[0-9]/)
});

// TypeScript types derived from schemas
export type SignupEndpointData = z.infer<typeof signupApiSchema>;
export type LoginEndpointData = z.infer<typeof loginApiSchema>;
export type RefreshTokenEndpointData = z.infer<typeof refreshTokenApiSchema>;
export type VerifyEmailEndpointData = z.infer<typeof verifyEmailApiSchema>;
export type RequestPasswordResetEndpointData = z.infer<typeof requestPasswordResetApiSchema>;
export type ResetPasswordEndpointData = z.infer<typeof resetPasswordApiSchema>; 
export type ProviderSignupEndpointData = z.infer<typeof providerSignupSchema>;