import tw from '@/libs/twrnc';
import { useThemeStr } from '@/store/theme-store';
import { Stack } from 'expo-router';

export default function CreateAccountLayout() {
  // Check for temp token and navigate if needed
const theme=useThemeStr()
  return (
    <Stack screenOptions={{ 
      headerShown: false,
      contentStyle: tw`bg-page-${theme}`,
      animation: 'slide_from_right'
    }}/>
  );
}


