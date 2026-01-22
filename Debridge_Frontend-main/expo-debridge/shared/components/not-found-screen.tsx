import { usePromptOverlayStore } from '@/store';
import { useEffect } from 'react';
import { View } from 'react-native';

export const NotFoundScreen = () => {
  const Alert = usePromptOverlayStore();

  useEffect(() => {
    Alert.show("Work in Progress", "This feature is currently under development.", undefined, 'info');
  }, []);

  return <View style={{ flex: 1 }} />;
};

export default NotFoundScreen;
