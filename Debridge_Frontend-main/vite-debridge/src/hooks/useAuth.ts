import { useMutation, useQuery } from '@tanstack/react-query';
import { authService } from '@/services/authService';
import { AuthUser } from '@/types';
import { authQueryKeys } from '@/constants';
import { useAuthStore } from '@/store/authStore';

export const useLogin = () =>
  useMutation({
    mutationFn: ({ email, password, rememberMe }: { email: string; password: string; rememberMe?: boolean }) =>
      authService.login(email, password, rememberMe),
  });

export const useLogout = () => {
  const logout = useAuthStore(s => s.logout)
  return useMutation({
    mutationFn: authService.logout,
    onSuccess: logout,
  });
}

export const useResetPassword = () =>
  useMutation({
    mutationFn: (email: string) => authService.resetPassword(email),
  });
