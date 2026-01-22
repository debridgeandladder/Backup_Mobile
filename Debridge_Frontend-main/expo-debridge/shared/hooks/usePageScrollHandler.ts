import { usePageDataStore } from '@/store/page-data-store';
import { useEffect } from 'react';
import { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';

export function usePageScrollHandler() {
  const setScrollY = usePageDataStore(s => s.setScrollY);
  const scrollY = useSharedValue(0);
  useEffect(() => {
    setScrollY(scrollY);
  }, [scrollY]);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      // console.log('SCROLL', event.contentOffset.y);
      scrollY.value = event.contentOffset.y;
    },
  });
  return scrollHandler;
}