import { Button, TextInputField } from '@/components';
import { AuthHeader, AuthLayout } from '@/modules/auth/components';
import { Link } from 'expo-router';
import React from 'react';
import { useForm } from 'react-hook-form';
import { Pressable, Text, View } from 'react-native';
import tw from 'twrnc';

export default function ResetPasswordScreen() {
  const { control, handleSubmit } = useForm();

  const handleReset = (data: any) => {
    console.log('Reset password:', data);
    // Handle password reset
  };

  return (
    <AuthLayout>
      <AuthHeader
        title="Password Reset"
        subtitle="Please type something you'll remember"
      />

      <View style={tw`gap-2 `}>
        <TextInputField
          name="newPassword"
          control={control}
          label="New Password"
          placeholder="Enter new password"
          secureTextEntry
        />

        <TextInputField
          name="confirmPassword"
          control={control}
          label="Confirm New Password"
          placeholder="Confirm new password"
          secureTextEntry
        />

        <Button
          text="Reset Password"
          type="primary"
          pill
          onPress={handleSubmit(handleReset)}
        />
        <View style={tw`flex-row justify-center items-center gap-1 mt-4`}>
          <Text style={tw`text-white`}>Already have an account?</Text>
          <Link href="/auth/(form)/login" asChild>

            <Pressable>
              <Text style={tw`text-primary font-medium`}>Login</Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </AuthLayout>
  );
} 
