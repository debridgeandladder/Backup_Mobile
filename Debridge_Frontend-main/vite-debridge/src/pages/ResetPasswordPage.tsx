import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'react-router-dom';
import { Zap, ArrowLeft } from 'lucide-react';
import { authService } from '@/services';
import { Button, Input } from '@/components/ui';
import { toast } from 'react-toastify';
import { ROUTES } from '@/constants';
import { AuthLayout } from './AuthLayout';

const resetSchema = z.object({
  email: z.string().email('Invalid email address'),
});

type ResetFormData = z.infer<typeof resetSchema>;

export const ResetPasswordPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<ResetFormData>({
    resolver: zodResolver(resetSchema),
  });

  const handleSubmit = async (data: ResetFormData) => {
    try {
      setIsLoading(true);
      await authService.resetPassword(data.email);
      setIsSubmitted(true);
      toast.success('Reset link sent to your email!');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to send reset link');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <AuthLayout>
        <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Zap className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-2xl font-display font-bold text-text-heading-light dark:text-text-heading-dark mb-2">
          Check Your Email
        </h2>
        <p className="text-text-sub-light dark:text-text-sub-dark mb-6">
          We've sent a password reset link to your email address. Please check your inbox and follow the instructions.
        </p>
        <Link to={ROUTES.LOGIN}>
          <Button className="w-full">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Login
          </Button>
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div className="mb-6">
        <h2 className="text-2xl font-display font-bold text-text-heading-light dark:text-text-heading-dark">
          Reset Password
        </h2>
        <p className="text-text-sub-light dark:text-text-sub-dark mt-2">
          Enter your email address and we'll send you a link to reset your password.
        </p>
      </div>

      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email address"
          error={form.formState.errors.email?.message}
          {...form.register('email')}
        />

        <Button type="submit" className="w-full" isLoading={isLoading}>
          Send Reset Link
        </Button>
      </form>

      <div className="mt-6 text-center">
        <Link to={ROUTES.LOGIN} className="text-sm text-primary hover:text-primary-dark flex items-center justify-center">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Login
        </Link>
      </div>
    </AuthLayout>
  );
};

export default ResetPasswordPage;
