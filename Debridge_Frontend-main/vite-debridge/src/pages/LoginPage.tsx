import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useLogin } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { toast } from 'react-toastify';
import { ROUTES } from '@/constants';
import { AuthLayout } from './AuthLayout';
//import { extractAxiosError } from '@/lib/utils';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean(),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [showPassword, setShowPassword] = useState(false);
  const loginMutation = useLogin();
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email:'dummy19011111@gmail.com',
      password: '12345678A',
      rememberMe: true,
    },
  });

  const handleSubmit = (data: LoginFormData) => {
    loginMutation.mutate(data, {
      onSuccess: (result) => {
        login(result.user, result.accessToken);
        toast.success('Login successful!');
        navigate(ROUTES.DASHBOARD);
      },
    });
  };

  return (
    <AuthLayout>
      <div className="mb-6 ">
        <h2 className="text-2xl font-display font-bold text-text-heading-light dark:text-text-heading-dark">
          Sign In
        </h2>
        <p className="text-text-sub-light dark:text-text-sub-dark mt-2">Please sign in with your admin credentials.</p>
      </div>

      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <Input 
          label="Email Address" 
          type="email" 
          error={form.formState.errors.email?.message} 
          {...form.register('email')} 
        />

        <div className="relative">
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            error={form.formState.errors.password?.message}
            {...form.register('password')}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" {...form.register('rememberMe')} />
            <span className="text-sm text-text-sub-light dark:text-text-sub-dark">Remember me</span>
          </label>
          <Link to={ROUTES.RESET_PASSWORD} className="text-sm text-primary hover:text-primary-dark">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" className="w-full" isLoading={loginMutation.isPending}>
          Sign In
        </Button>
      </form>
    </AuthLayout>
   );
};

export default LoginPage;
