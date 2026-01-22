import { z } from 'zod';

const passwordZodObject = z
  .string({ required_error: 'Password required!' })
  .min(8, 'Password must be at least 8 characters long.')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter.')
  .regex(/[0-9]/, 'Password must contain at least one number.');

const emailOrPhoneSchema = z
  .string({ required_error: 'Email or phone number required!' })
  .min(1, 'Email or phone number required!')
  .refine(
    (val) => {
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      const phoneRegex = /^\+?\d{8,}$/;
      return emailRegex.test(val) || phoneRegex.test(val);
    },
    'Please enter a valid email or phone number'
  );

export const loginSchema = z.object({
  email: emailOrPhoneSchema,
  password: passwordZodObject,
  rememberMe: z.boolean().optional(),
});

export const signupSchema = z.object({
  /*fullName: z
    .string({ required_error: 'Full name required!' })
    .min(5, 'Enter your full name ') , */

  email: z
    .string({ required_error: 'Email required!' })
    .min(1, 'email required!')
    .email('Please enter a valid email address (e.g., user@example.com).'),
});

export const passwordAndConfirmSchema = z.object({
  password: passwordZodObject,
  confirmPassword: z
    .string({ required_error: 'Confirm your password!' })
}).superRefine((data, ctx) => {
  if (data.password !== data.confirmPassword) {
    ctx.addIssue({
      code: 'custom',
      path: ['confirmPassword'],
      message: "Passwords don't match.",
    });
  }
});

export const addPhoneSchema = z.object({
  phone: z.object({
    code: z.string({ required_error: 'code required!' }).min(1, 'code required!'),
    phone: z.string({ required_error: 'phone required!' }).min(1, 'phone required!'),
  }),
});

export const forgotPasswordSchema = z.object({
  email: z
    .string({ required_error: 'email required!' })
    .min(1, 'email required!')
    .email('Please enter a valid email address (e.g., user@example.com).'),
});

export const resetPasswordSchema = z.object({
  password: passwordZodObject,
  confirmPassword: z
    .string({ required_error: 'Confirm your password' })
  //.min(1, 'confirmPassword required!')
}).superRefine((data, ctx) => {
  if (data.password !== data.confirmPassword) {
    ctx.addIssue({
      code: 'custom',
      path: ['confirmPassword'],
      message: 'Passwords do not match. Please re-enter them.',
    });
  }
});

export const otpSchema = z.object({
  otp: z
    .string({ required_error: 'Enter OTP!' })
    .length(6, 'Please enter the 6-digit code sent to you'),
});

export const resetOtpSchema = z.object({
  otp: z
    .string({ required_error: 'Enter OTP!' })
    .length(5, 'Please enter the 6-digit reset code'),
});

export const profileFormSchema = z.object({
  full_name: z
    .string({ required_error: 'Full name required!' })
    .min(3, 'Enter your full name')
    .refine(
      (val) => !/\d/.test(val),
      { message: 'Full name cannot contain numbers.' }
    ),
  phone_number: z
    .string({ required_error: 'Phone number required!' })
    .min(8, 'Enter a valid phone number')
    .regex(/^\+?\d{8,}$/, 'Enter a valid phone number'),
});

export const serviceBioSchema = z.object({
  bio: z.string().min(5, 'Service bio required'),
  service_tag_id: z.string({ required_error: 'Service tag required!' }),
});

export type ServiceBioForm = z.infer<typeof serviceBioSchema>;

export const kycDetailsSchema = z.object({
  legalName: z.string({ required_error: 'Legal name required!' }).min(3, 'Enter your legal name'),
  dob: z.string({ required_error: 'Date of birth required!' }).refine(
    (val) => {
      const minAge = 13
      const date = new Date(val);
      const now = new Date();
      const age = now.getFullYear() - date.getFullYear();
      if (age < minAge) return false;
      if (age === minAge) {
        // Check month/day
        if (now.getMonth() < date.getMonth()) return false;
        if (now.getMonth() === date.getMonth() && now.getDate() < date.getDate()) return false;
      }
      return true;
    },
    { message: 'You must be at least 13 years old.' }
  ),
  nationality: z.string({ required_error: 'Nationality required!' }).min(2, 'Enter your nationality'),
});

export type LoginForm = z.infer<typeof loginSchema>;
export type SignupForm = z.infer<typeof signupSchema>;
export type ConfirmPasswordForm = z.infer<typeof resetPasswordSchema>;
export type AddPhoneForm = z.infer<typeof addPhoneSchema>;
export type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordForm = z.infer<typeof resetPasswordSchema>;
export type OtpForm = z.infer<typeof otpSchema>;
export type ResetOtpForm = z.infer<typeof resetOtpSchema>;
export type ProfileForm = z.infer<typeof profileFormSchema>;
export type KycDetailsForm = z.infer<typeof kycDetailsSchema>;


