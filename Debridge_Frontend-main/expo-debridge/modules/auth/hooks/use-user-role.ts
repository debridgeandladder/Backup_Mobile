import { useUserStore } from "@/store";

import { UserRole } from "@/modules/auth/types/user";

export const useUserRole = () => {
  const role = useUserStore((s) => s.profile)?.role;
  return role;
};

export const useIsServiceProvider = () =>
  useUserRole() === UserRole.SERVICE_PROVIDER;
export const useIsServiceUser = () => useUserRole() === UserRole.SERVICE_USER;
