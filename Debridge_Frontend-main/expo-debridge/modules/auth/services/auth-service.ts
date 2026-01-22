import { ENDPOINTS } from "@/consts/endpoints";
import api from "@/libs/axios";
import { log } from "@/libs/logger";
import {
  ProviderSignupEndpointData,
  SignupContextType,
  SignupEndpointData,
} from "@/modules/auth/types";
import { UserRole } from "@/modules/auth/types/user";
import { extractAxiosError } from "@/utils/extractAxiosError";
import { } from "../types";
import { AuthSessionService } from "./auth-session";
import { EmailAuthService } from "./email-auth";
import { GoogleAuthService } from "./google-auth";
import { ProfileService } from "./profile-service";
import { TokenManager } from "./token-manager";

export const AuthService = {
  // Convenience wrappers
  emailExists: async (email: string) => {
    log("emailExists:START", { email });
    try {
      log("emailExists:GET", { endpoint: ENDPOINTS.emailExists });
      const { data } = await api.post<{ data: boolean }>(ENDPOINTS.emailExists, { email });
      log("emailExists:RESPONSE", data);
      return Boolean(data?.data);
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("emailExists:ERROR", errMsg);
      throw new Error(errMsg || "Failed to check email");
    }
  },
  signupEmailServiceProvider: async (
    data: Omit<ProviderSignupEndpointData, "method" | "role">,
    setNewUserInfo: SignupContextType["setNewUserInfo"]
  ) =>
    EmailAuthService.signupWithEmail(
      { ...data, role: UserRole.SERVICE_PROVIDER },
      setNewUserInfo
    ),
  signupEmailServiceUser: async (
    data: Omit<SignupEndpointData, "method" | "role">,
    setNewUserInfo: SignupContextType["setNewUserInfo"]
  ) =>
    EmailAuthService.signupWithEmail(
      { ...data, role: UserRole.SERVICE_USER },
      setNewUserInfo
    ),

  async logout(): Promise<void> {
    log("logout:START");

    try {
      const accessToken = await TokenManager.getToken();
      const refreshToken = await TokenManager.getRefreshToken();

      log("logout:POST", { endpoint: ENDPOINTS.logout, accessToken, refreshToken });

      await api.post(ENDPOINTS.logout, { accessToken, refreshToken });
      log("logout:CLEAR_SESSION");
      await AuthSessionService.clearSession();
      log("logout:POST_SUCCESS");
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("logout:ERROR", errMsg);
    } finally {
      log("logout:END");
    }
  },

  loginWithEmail: EmailAuthService.loginWithEmail,

  // Verification status
  async getVerificationStatus(userId: string) {
    log("getVerificationStatus:START", { userId });
    try {
      log("getVerificationStatus:GET", { endpoint: ENDPOINTS.verificationStatus(userId) });
      const { data } = await api.get(ENDPOINTS.verificationStatus(userId));
      log("getVerificationStatus:RESPONSE", data);
      return data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("getVerificationStatus:ERROR", errMsg);
      throw new Error(errMsg || "Failed to get verification status");
    }
  },

  // Password reset request
  async requestPasswordReset(email: string) {
    log("requestPasswordReset:START", { email });
    try {
      log("requestPasswordReset:POST", { endpoint: ENDPOINTS.resetPasswordRequest });
      const { data } = await api.post(ENDPOINTS.resetPasswordRequest, { email });
      log("requestPasswordReset:RESPONSE", data);
      return data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("requestPasswordReset:ERROR", errMsg);
      throw new Error(errMsg || "Failed to request password reset");
    }
  },

  // Password reset (expects backend-defined payload e.g., { token, password })
  async resetPassword(payload: Record<string, any>) {
    log("resetPassword:START");
    try {
      log("resetPassword:POST", { endpoint: ENDPOINTS.resetPassword });
      const { data } = await api.post(ENDPOINTS.resetPassword, payload);
      log("resetPassword:RESPONSE", data);
      return data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("resetPassword:ERROR", errMsg);
      throw new Error(errMsg || "Failed to reset password");
    }
  },

  ...ProfileService,
  ...GoogleAuthService,
};
