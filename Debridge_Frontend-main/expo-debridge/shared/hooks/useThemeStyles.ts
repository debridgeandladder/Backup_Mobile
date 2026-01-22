import { useIsServiceProvider, useUserRole } from '@/modules/auth/hooks';
import { UserRole } from '@/modules/auth/types';
import { useThemeStore, useThemeStrs } from '@/store/theme-store';
import { useLocalSearchParams } from 'expo-router';
import { useAuthStore } from '@/modules/auth/store/auth-store';
import { useEffect, useState } from 'react';
import { UserRoleStorage } from '@/modules/auth/services/user-role-storage';



export const useThemeStyles = () => {
  const { theme, theme2 } = useThemeStrs()

};

export const getPrimaryColor = (role: UserRole) => {
  return role === UserRole.SERVICE_PROVIDER ? 'secondary' : 'primary'
}

export const usePageRole = (roleExternal?: UserRole,defualtRole=UserRole.SERVICE_USER) => {
  const [roleFromSession, setRoleFromSession] = useState<UserRole | null>(null)
  useEffect(() => {
    const setUpRoleFromSession = async () => {
      const role = await UserRoleStorage.getRole()
      if (!role) return
      setRoleFromSession(role)
    }
    setUpRoleFromSession()
  }, [])
  const roleFromParams = useLocalSearchParams().role as UserRole
  const roleFromSignup = useAuthStore(s => s.newUserInfo?.role)
  const roleFromAuth = useUserRole()
  return roleExternal || roleFromParams || roleFromSignup || roleFromSession || roleFromAuth || defualtRole
}

export const usePrimaryColor = (roleExternal?: UserRole) => {
  return getPrimaryColor(usePageRole(roleExternal));
}

export const useHeadingColor = (roleExternal?: UserRole) => {
  return usePageRole(roleExternal) === UserRole.SERVICE_PROVIDER ? 'heading-secondary' : 'heading'
}

export const useDynamcicColors = (roleExternal?: UserRole) => {
  const primary = usePrimaryColor(roleExternal)
  const heading = useHeadingColor(roleExternal)
  return {
    primary,
    heading
  }
}
