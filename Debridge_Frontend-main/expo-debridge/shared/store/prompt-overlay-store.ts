import type { ReactNode } from 'react';
import { create } from 'zustand';

export interface AlertButton {
  text: string;
  style?: 'default' | 'cancel' | 'destructive' | 'primary';
  onPress?: () => void;
  preventHideOnPress?: boolean;
}

export type PromptMode = 'default' | 'success' | 'error' | 'info';

interface PromptOverlayState {
  visible: boolean;
  title: ReactNode;
  message: ReactNode;
  buttons: (AlertButton | undefined)[];
  preventHide: boolean;
  mode: PromptMode;
  show: (title: ReactNode, message: ReactNode, buttons?: (AlertButton | undefined)[], mode?: PromptMode) => void;
  hide: () => void;
}

export const usePromptOverlayStore = create<PromptOverlayState>((set) => ({
  visible: false,
  title: '',
  message: '',
  preventHide: false,
  buttons: [],
  mode: 'default',
  show: (title, message, buttons = [{ text: 'OK' }], mode = 'default') => set({ visible: true, title, message, buttons, mode: mode }),
  hide: () => set({ visible: false, title: '', message: '', buttons: [], mode: 'default', preventHide: false }),
}));


export const usePromptOverlay = () => {
  const showPrompt = usePromptOverlayStore(s => s.show)
  const hidePrompt = usePromptOverlayStore(s => s.hide)

  return { showPrompt, hidePrompt, show: showPrompt, hide: hidePrompt }
}
