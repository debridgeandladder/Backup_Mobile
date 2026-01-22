// app/+not-found.tsx
import BgGradient from '@/components/bg-gradient';
import BridgexLogoSmall from '@/components/bridgex-logo-small';
import tw from '@/libs/twrnc';
import { usePromptOverlayStore, useThemeStr } from '@/store';
import { useDropActiveLead } from '@/store/active-lead-store';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, Text, TouchableOpacity, View } from 'react-native';

export default function NotFoundScreen() {
  
  const theme = useThemeStr();
  const Alert = usePromptOverlayStore();
  useDropActiveLead()

  const showAlert=()=>{
    Alert.show("Work in Progress", "This feature/page is currently under development.",[
      {text:"Ok", onPress:()=>router.back()},
    ], 'info');
  }

  return (
    <Pressable onPress={showAlert} style={tw`flex-1`}>
    <View style={tw`flex-1 bg-page-${theme} items-center justify-center`}>
      <BgGradient />
      <BridgexLogoSmall light showTagline showTitle/>
      <TouchableOpacity onPress={showAlert} style={tw`relative centered`}>
      <Ionicons name="laptop-outline" size={200} color={tw.color('soft-light')} />
<View style={tw`absolute opacity-40 centered`}>
<Text style={tw`text-center text-2xl font-bold text-heading-light`}>{"</>"}</Text>
<Text style={tw`text-center text-sm font-bold text-heading-light`}>{"Work in Progress"}</Text>
</View>
</TouchableOpacity>

    </View>
</Pressable>
  );
}
