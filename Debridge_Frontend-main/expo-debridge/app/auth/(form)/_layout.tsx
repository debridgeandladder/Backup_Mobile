import BgGradient from '@/components/bg-gradient';
import tw from '@/libs/twrnc';
import AuthScreenHeader from '@/modules/auth/components/auth-screen-header';
import { useAuthStore } from '@/modules/auth/store/auth-store';
import { UserRole } from '@/modules/auth/types';
import { useThemeStr } from '@/store/theme-store';
import { Stack, useLocalSearchParams } from 'expo-router';
import { KeyboardAvoidingView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function FromLayout() {
  const theme = useThemeStr()

  return (
    <>
      <SafeAreaView style={tw`flex-1 bg-page-${theme}`}>
        <AuthScreenHeader showTagline />
        <KeyboardAvoidingView
          style={tw`flex-1`}
          behavior='padding'
        >
          <Stack screenOptions={{
            //header: AuthScreenHeader,
            headerShown: false,
            animation: 'slide_from_right',
            contentStyle: tw`flex-grow  bg-transparent`
          }} />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  )
}


