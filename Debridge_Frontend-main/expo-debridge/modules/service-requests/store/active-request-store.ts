import { create } from 'zustand';
import { clearActiveLeadId, setActiveLeadId } from '../libs/request-storage';

interface ActiveRequestStore {
  activeLeadId: string | null;
  isLoading: boolean;
  setActiveLeadId: (leadId: string) => Promise<void>;
//   getActiveLeadId: () => Promise<void>;
  clearActiveLeadId: () => Promise<void>;
}

export const useActiveRequestStore = create<ActiveRequestStore>((set, get) => ({
  activeLeadId: null,
  isLoading: false,

  setActiveLeadId: async (leadId: string) => {
    set({ isLoading: true });
    try {
      await setActiveLeadId(leadId);
      set({ activeLeadId: leadId, isLoading: false });
    } catch (error) {
      console.error('Error setting active lead ID:', error);
      set({ isLoading: false });
      throw error;
    }
  },

  clearActiveLeadId: async () => {
    set({ isLoading: true });
    try {
      await clearActiveLeadId();
      set({ activeLeadId: null, isLoading: false });
    } catch (error) {
      console.error('Error clearing active lead ID:', error);
      set({ isLoading: false });
      throw error;
    }
  },
}));
