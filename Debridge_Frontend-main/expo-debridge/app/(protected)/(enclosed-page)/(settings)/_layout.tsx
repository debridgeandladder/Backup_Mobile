import { Stack } from 'expo-router';
import { EnclosedLayout } from '@/components/enclosed-layout';

export default function EnclosedSettingPageLayout() {
  return (
    <EnclosedLayout heading="Settings">
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: 'transparent' } }} />
    </EnclosedLayout>
  );
}
