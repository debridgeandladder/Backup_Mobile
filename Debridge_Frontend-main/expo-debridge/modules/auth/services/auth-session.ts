import { log } from "@/libs/logger";
import { UserRole } from "../types";
import { TokenManager } from "./token-manager";
import { UserRoleStorage } from "./user-role-storage";


export const AuthSessionService = {
  setSession: async (token: string, refreshToken?: string, role?: UserRole, persistRefreshToken: boolean = true) => {
    log('setSession:START', { token, refreshToken, role, persistRefreshToken });
    await TokenManager.setToken(token)
    if (refreshToken && persistRefreshToken) {
      await TokenManager.setRefreshToken(refreshToken);
    }
    if (role) {
      await UserRoleStorage.setRole(role);
      console.log('setSession:UserRoleStorage.setRole.profile', role)
    }
    log('setSession:END');
  },
  isLoggedIn: async () => {
    log('isLoggedIn:START');
    const token = await TokenManager.getToken()
    const result = !!token;
    log('isLoggedIn:END', { result });
    return result;
  },
  clearSession: async () => {
    log('clearSession:START');
    await TokenManager.clearToken();
    await TokenManager.clearRefreshToken();
    await TokenManager.clearTempToken();
    await TokenManager.clearCredentials();
    await UserRoleStorage.clearRole();
    log('clearSession:END');
  },
};
