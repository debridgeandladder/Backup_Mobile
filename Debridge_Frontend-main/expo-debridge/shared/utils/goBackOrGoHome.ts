import { router } from 'expo-router';
import { PAGES } from '@/consts/pages';

export const goBackOrGoHome = () => {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace(PAGES.HOME);
  }
};