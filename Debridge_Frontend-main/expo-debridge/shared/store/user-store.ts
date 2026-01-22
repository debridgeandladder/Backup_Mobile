import { ServiceProvider, User } from '@/modules/auth/types/user';
import { create } from 'zustand';



interface UserState {
  profile: User | ServiceProvider | null;
  isProfileLoading: boolean;
  setUserProfile: (profile: User | ServiceProvider) => void;
  setIsProfileLoading: (loading: boolean) => void;
  clearProfile: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  profile: null,
  isProfileLoading: false,

  setUserProfile: (profile) => set({ profile }),
  setIsProfileLoading: (loading) => set({ isProfileLoading: loading }),
  clearProfile: () => set({ profile: null }),
}));
