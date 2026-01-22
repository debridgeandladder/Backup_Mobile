import { Button } from '@/components';
import tw from '@/libs/twrnc';
import { AuthHeader, AuthLayout } from '@/modules/auth/components';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { View } from 'react-native';

export default function KycVerificationScreen() {
  const router = useRouter();
  return (
    <AuthLayout centered>
      <View style={tw`items-center`}>
        <AuthHeader
          title="Verify Your Identity"
          subtitle="As a service provider, we need to verify your identity before you continue on the platform."
          centered
        />
        <View style={tw`my-8 items-center`}>
          <MaterialIcons name="verified-user" size={96} color={tw.color('soft-light')} />
        </View>
        <View style={tw`px-10`}>
        <Button
          text="Begin Verification"
          type='primary'
          pill
          onPress={() => router.push('/auth/sp/kyc-details')}
          style={tw`w-full mt-4`}
          textStyle={tw`flex-1 text-center`}
        />
      </View>
      </View>
    </AuthLayout>
  );
}
