import { SharedValue } from 'react-native-reanimated';
import { create } from 'zustand';

interface PageDataState {
  title: string;
  setTitle: (title: string) => void;
  scrollY: SharedValue<number> | null;
  setScrollY: (scrollY: SharedValue<number>) => void;
}

export const usePageDataStore = create<PageDataState>((set) => ({
  title: '',
  setTitle: (title) => set({ title }),
  scrollY: null,
  setScrollY: (scrollY) => set({ scrollY }),
})); 
