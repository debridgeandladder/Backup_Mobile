import { Button } from '@/components';
import tw from '@/libs/twrnc';
import { AuthHeader, AuthLayout } from '@/modules/auth/components';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

export default function RequestSuccessScreen() {
  const router = useRouter();

  return (
    <AuthLayout centered>
      <View style={tw`items-center`}>
        <View style={tw`absolute fixed bg-primary flex-1 w-[1000%] h-[1000%] top-[-100%] left-[-100%]`} />
        <AuthHeader
          title="Request Created!"
          subtitle="Your service request has been successfully created and is now visible to service providers."
          centered
        />
        <View style={tw`my-8 items-center`}>
          <MaterialIcons name="check-circle" size={96} color={tw.color('green-500')} />
        </View>
        <View style={tw`w-full gap-4`}>
          <Button
            text="View My Requests"
            pill
            onPress={() => router.push('/su/activity')}
            style={tw`w-full`}
          />
          <Button
            text="Create Another Request"
            pill
            onPress={() => router.push('/su/create-request')}
            style={tw`w-full`}
          />
          <Button
            text="Back to Home"
            pill
            onPress={() => router.push('/su/home')}
            style={tw`w-full`}
          />
        </View>
      </View>
    </AuthLayout>
  );
} 