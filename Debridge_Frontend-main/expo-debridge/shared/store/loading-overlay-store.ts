import { useCallback } from 'react';
import { create } from 'zustand';

interface LoadingOverlayState {
  visible: boolean;
  message: string;
  heading: string;
  show: (message?: string, heading?: string) => void;
  hide: () => void;
}

export const useLoadingOverlayStore = create<LoadingOverlayState>((set) => ({
  visible: false,
  message: 'Loading...',
  heading: '',
  show: (message = 'Loading...', heading = '') => set({ visible: true, message, heading }),
  hide: () => set({ visible: false, message: 'Loading...', heading: '' }),
}));

export const useLoadingOverlay = () => {
  const showLoading = useLoadingOverlayStore(s => s.show)
  const hideLoading = useLoadingOverlayStore(s => s.hide)

  const hide = useCallback(() => {
    setTimeout(hideLoading, 300)
  }, [hideLoading])
  return { showLoading, hideLoading, show: showLoading, hide }
}
