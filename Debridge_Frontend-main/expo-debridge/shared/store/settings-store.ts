import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect } from 'react';
import { create } from 'zustand';

export const SETTINGS_KEYS = {
  LOCATION: 'location',
  NOTIFICATIONS: 'notifications',
} as const;

export const DEFAULT_SETTINGS = {
  [SETTINGS_KEYS.LOCATION]: true,
  [SETTINGS_KEYS.NOTIFICATIONS]: true,
} as const;

export type SettingsKey = typeof SETTINGS_KEYS[keyof typeof SETTINGS_KEYS];

interface SettingsState {
  settings: Record<string, any>;
  setSetting: (key: SettingsKey, value: any) => void;
  loadSettings: () => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  settings: {},
  setSetting: (key, value) => {
    set((state) => ({
      settings: { ...state.settings, [key]: value },
    }));
  },
  loadSettings: async () => {
    const loadedSettings: Record<string, any> = {};
    for (const key of Object.values(SETTINGS_KEYS)) {
      try {
        const value = await AsyncStorage.getItem(key);
        loadedSettings[key] = value !== null ? JSON.parse(value) : DEFAULT_SETTINGS[key as keyof typeof DEFAULT_SETTINGS];
      } catch (error) {
        console.error('Error loading setting:', error);
        loadedSettings[key] = DEFAULT_SETTINGS[key as keyof typeof DEFAULT_SETTINGS];
      }
    }
    set({ settings: loadedSettings });
  },
}));

export const useSyncSettings = () => {
  const settings = useSettingsStore((state) => state.settings);

  useEffect(() => {
    const syncSettings = async () => {
      for (const [key, value] of Object.entries(settings)) {
        try {
          await AsyncStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
          console.error('Error syncing setting:', error);
        }
      }
    };
    syncSettings();
  }, [settings]);
};
