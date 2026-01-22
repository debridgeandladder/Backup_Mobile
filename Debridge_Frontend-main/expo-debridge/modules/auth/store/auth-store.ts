import { NewUserInfo, ServiceProviderInfo } from '@/modules/auth/types';
import { create } from 'zustand';

type AuthStore = {
    newUserInfo: NewUserInfo;
    serviceProviderInfo: ServiceProviderInfo;
    // Password reset flow
    resetEmail?: string;
    resetNewPassword?: string;

    setNewUserInfo: (info: Partial<NewUserInfo>) => void;
    setServiceProviderInfo: (info: Partial<ServiceProviderInfo>) => void;

    setResetEmail: (email?: string) => void;
    setResetNewPassword: (password?: string) => void;
    clearResetFlow: () => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
    newUserInfo: {},
    serviceProviderInfo: {},

    setNewUserInfo: (info) =>
        set((state) => ({ newUserInfo: { ...state.newUserInfo, ...info } })),

    setServiceProviderInfo: (info) =>
        set((state) => ({ serviceProviderInfo: { ...state.serviceProviderInfo, ...info } })),

    setResetEmail: (email) => set(() => ({ resetEmail: email })),
    setResetNewPassword: (password) => set(() => ({ resetNewPassword: password })),
    clearResetFlow: () => set(() => ({ resetEmail: undefined, resetNewPassword: undefined })),
}));


