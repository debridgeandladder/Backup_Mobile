import { ENDPOINTS } from "@/consts/endpoints";
import api from "@/libs/axios";
import { log } from "@/libs/logger";
import { extractAxiosError } from "@/utils/extractAxiosError";
import {
  LoginEndpointData,
  LoginResponse,
  ProviderSignupEndpointData,
  SignupContextType,
  SignupEndpointData,
  SignupResponse,
  UserRole,
} from "../types";
import { AuthSessionService } from "./auth-session";
import { TokenManager } from "./token-manager";
import { UserRoleStorage } from "./user-role-storage";

export const EmailAuthService = {
  // Unified Email signup (routes by role)
  signupWithEmail: async (
    data: Omit<SignupEndpointData, "method" | "role"> & {
      role?: SignupEndpointData["role"];
      bio?: string;
    },
    setNewUserInfo: SignupContextType["setNewUserInfo"]
  ) => {
    data = { ...data, email: String(data.email).toLowerCase() }
    log("signupWithEmail:START", { data });
    try {
      const role = data.role ?? UserRole.SERVICE_USER;
      const payload = {
        ...data,
        method: "email",
        role,
      } as SignupEndpointData | ProviderSignupEndpointData;

      //FORCE USE SERVICE PROVIDER SIGNUP ENDPOINT FOR BOTH SU AND SP 
      const endpoint = ENDPOINTS.createServiceProvider;

      /*
        role === UserRole.SERVICE_PROVIDER
          ? ENDPOINTS.createServiceProvider
         : ENDPOINTS.createServiceUser;
      */

      log(`signupWithEmail:POST as ${role}`, { endpoint, data: payload });
      const { data: responseData } = await api.post<SignupResponse>(
        endpoint,
        payload
      );
      //dummy data to allow access to the app
      // {
      //   data: dummyUserAuthResponse(data)
      // }

      console.log(responseData);
      if (responseData && responseData.data.token) {
        await TokenManager.setTempToken(responseData.data.token);
        setNewUserInfo({
          id: responseData.data.user.id,
          ...responseData.data.verificationStatus,
        });
        await TokenManager.saveCredentials(data.email, data.password);
        await UserRoleStorage.setRole(role);
        log(`signupWithEmail:SUCCESS as ${role}`);
        return responseData;
      }

      throw new Error("Signup failed - no token received");
    } catch (error) {
      const errMsg = extractAxiosError(error);
      if (errMsg.includes('500')) {
        throw new Error("This email is already registered, please login");
      }
      log("signupWithEmail:ERROR", errMsg);

      throw error;
    }
  },

  // Convenience wrappers
  signupEmailServiceProvider: async (
    data: Omit<ProviderSignupEndpointData, "method" | "role">,
    setNewUserInfo: SignupContextType["setNewUserInfo"]
  ) => {
    return EmailAuthService.signupWithEmail(
      { ...data, role: UserRole.SERVICE_PROVIDER },
      setNewUserInfo
    );
  },

  signupEmailServiceUser: async (
    data: Omit<SignupEndpointData, "method" | "role">,
    setNewUserInfo: SignupContextType["setNewUserInfo"]
  ) => {
    return EmailAuthService.signupWithEmail(
      { ...data, role: UserRole.SERVICE_USER },
      setNewUserInfo
    );
  },

  // Email or Phone login
  loginWithEmail: async (data: LoginEndpointData & { rememberMe?: boolean, role: UserRole }) => {
    const payload = { ...data };
    
    if (payload.email) {
      payload.email = String(payload.email).toLowerCase();
    }
    
    payload.rememberMe = true;
    log("loginWithmail:START", { data });
    try {
      log("loginWithEmail:POST", { endpoint: ENDPOINTS.login, data: payload });

      const { data: response } = await api.post<LoginResponse>(
        ENDPOINTS.login,
        payload
      );

      //TODO: remove this once backend is fixed
      //force role
      response.data.user.role = data.role;
      log("loginWithEmail:RESPONSE", response.data);

      if (response.data.token) {
        log("loginWithEmail:SET_SESSION", {
          token: response.data.token,
          refreshToken: response.data.refreshToken,
        });
        await AuthSessionService.setSession(
          response.data.token,
          response.data.refreshToken,
          response.data.user.role,
          data.rememberMe ? true : false
        );

        const identifier = data.email || data.phone_number || '';
        await TokenManager.saveCredentials(identifier, data.password!);

        log("loginWithEmail:SUCCESS", response.data);
        return response.data;
      }

      log("loginWithEmail:FAIL_NO_TOKEN", response.data);
      throw new Error("Login failed - no token received");
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("loginWithEmail:ERROR", errMsg);
      throw new Error(errMsg || "Login failed");
    }
  },
};
