import AsyncStorage from '@react-native-async-storage/async-storage';
import { Appearance } from 'react-native';
import { create } from 'zustand';

type Theme = 'light' | 'dark';

interface ThemeState {
  theme: Theme;
  isInitialized: boolean;
  toggleTheme: () => Promise<void>;
  setTheme: (theme: Theme) => Promise<void>;
  initTheme: () => Promise<void>;
}

const THEME_STORAGE_KEY = 'theme';

const getSystemTheme = (): Theme => {
  const colorScheme = Appearance.getColorScheme();
  return colorScheme === 'dark' ? 'dark' : 'light';
};

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: 'light',
  isInitialized: false,

  toggleTheme: async () => {
    const currentTheme = get().theme;
    const newTheme: Theme = currentTheme === 'light' ? 'dark' : 'light';

    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, newTheme);
      set({ theme: newTheme });
    } catch (error) {
      console.error('Failed to persist theme:', error);
    }
  },

  setTheme: async (theme: Theme) => {
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, theme);
      set({ theme });
    } catch (error) {
      console.error('Failed to persist theme:', error);
    }
  },

  initTheme: async () => {
    try {
      // Try to load theme from AsyncStorage
      const storedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);

      if (storedTheme === 'light' || storedTheme === 'dark') {
        set({ theme: storedTheme, isInitialized: true });
      } else {
        // Fallback to system theme
        const systemTheme = getSystemTheme();
        set({ theme: systemTheme, isInitialized: true });
      }
    } catch (error) {
      console.error('Failed to initialize theme:', error);
      // Fallback to system theme on error
      const systemTheme = getSystemTheme();
      set({ theme: systemTheme, isInitialized: true });
    }
  },
}));


export const useThemeStr = () => 'light'//useThemeStore(s => s.theme)
export const useThemeStrs = () => {
  const theme = useThemeStr()
  return {
    theme,
    theme2: theme,
    theme3: theme === 'dark' ? theme : 'light3'
  }
}
