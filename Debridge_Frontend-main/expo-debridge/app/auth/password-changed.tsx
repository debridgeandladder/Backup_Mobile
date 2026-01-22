import { Button } from '@/components';
import tw from '@/libs/twrnc';
import { AuthHeader, AuthLayout } from '@/modules/auth/components';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PasswordChanged() {
  const router = useRouter();

  return (
    <AuthLayout centered>
      <View style={tw`items-center`}>
        <SafeAreaView style={tw`flex-1 items-center justify-center`}>
          <AuthHeader
            title="Password Changed"
            subtitle="Your password was successfully changed"
            centered
            light
          />

          <View style={tw`my-8 items-center`}>
            {/* Big password ok icon */}
            <Animated.View style={tw` bg-black/20 rounded-3xl w-[150px] h-[150px] mb-4 centered`}>
              {/* Using MaterialIcons from @expo/vector-icons */}
              <MaterialIcons name="lock-outline" size={48} color="#fff" />
              <View style={tw`absolute bottom-2 right-2 bg-primary/20 rounded-full p-0.5`}>
                <MaterialIcons name="check-circle" size={28} color="#fff" />
              </View>
            </Animated.View>
          </View>
          <Button pill
            style={tw`w-full centered text-center`}
            text="Back to Login"
            type="normal"
            onPress={() => router.push('/auth')}
          />

        </SafeAreaView>
      </View>
    </AuthLayout>
  );
}
