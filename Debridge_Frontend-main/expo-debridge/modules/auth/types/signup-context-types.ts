import { CreateUser, ServiceProviderSpecificFields } from "./user";

export type NewUserInfo = Partial<CreateUser & { id: string, provider: 'email' | 'google' | 'facebook', password?: string }>
export type ServiceProviderInfo = Partial<ServiceProviderSpecificFields>;

export interface SignupContextType {
  newUserInfo: NewUserInfo;
  setNewUserInfo: (info: Partial<NewUserInfo>) => void;
  serviceProviderInfo: ServiceProviderInfo;
  setServiceProviderInfo: (info: Partial<ServiceProviderInfo>) => void;
}

