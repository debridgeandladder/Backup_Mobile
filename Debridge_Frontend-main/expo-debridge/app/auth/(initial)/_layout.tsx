import tw from '@/libs/twrnc';
import AuthScreenHeader from '@/modules/auth/components/auth-screen-header';
import { useThemeStr } from '@/store/theme-store';
import { Tabs } from 'expo-router';
import { KeyboardAvoidingView, View, } from 'react-native';
import { SafeAreaFrameContext, SafeAreaView } from 'react-native-safe-area-context';

export default function InialAuthPagesLayout() {
  const theme = useThemeStr()
  return (
    <View style={tw`flex-1 bg-page-${theme}`}>
      <Tabs screenOptions={{
        //header: AuthScreenHeader,
        headerShown: false,
        animation: 'fade',
        sceneStyle: tw`flex-grow  bg-page-${theme}`,
        tabBarShowLabel: false,
        tabBarStyle: tw`hidden`,
      }} >
        <Tabs.Screen name='signup' />
        <Tabs.Screen name='auth' />
        <Tabs.Screen name='login' />
      </Tabs>
    </View>
  )
}


