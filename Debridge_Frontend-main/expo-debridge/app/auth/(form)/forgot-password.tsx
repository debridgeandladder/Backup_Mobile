import { Button, TextInputField } from '@/components';
import useFormSubmit from '@/hooks/useFormSubmit';
import { showToast } from '@/libs';
import { AuthHeader, AuthLayout } from '@/modules/auth/components';
import { usePasswordResetRequestMutation } from '@/modules/auth/hooks';
import { AuthService } from '@/modules/auth/services';
import { useAuthStore } from '@/modules/auth/store/auth-store';
import { passwordAndConfirmSchema } from '@/modules/auth/types';
import { useLoadingOverlay, usePromptOverlayStore } from '@/store';
// request mutation will be fired on the next screen per flow
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import tw from 'twrnc';
import { z } from 'zod';

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export default function ForgotPasswordScreen() {
  const { email: initialEmail } = useLocalSearchParams();
  const setResetEmail = useAuthStore(s => s.setResetEmail);
  const Alert = usePromptOverlayStore();
  const Lodaing = useLoadingOverlay();

  const passwordResetMutation = usePasswordResetRequestMutation();


  const handleProceed = async (data: { email: string }) => {
    if (passwordResetMutation.isPending) return;

    const email = data.email.trim().toLowerCase();

    setResetEmail(email);
    try {
      Lodaing.show('Sending password reset email', 'Requesting Reset');
      await passwordResetMutation.mutateAsync({ email });
      Lodaing.hide();
      showToast({ text1: 'Reset initiated', text2: 'Password reset code request sent' });
      router.push('/auth/reset-create-new-password');
    } catch (err) {
      Alert.show('Failed to send password reset request', 'Error');
    } finally {
      Lodaing.hide();
    }
  };

  const {
    control,
    onSubmit,
    isLoading: formIsLoading,
  } = useFormSubmit({
    schema: forgotPasswordSchema,
    onValid: handleProceed,
    defaultValues: {
      email: (initialEmail as string) || '',
    },
    defaultErrMsg: 'Please enter a valid email address',
  });

  const isLoading = formIsLoading || passwordResetMutation.isPending;

  return (
    <AuthLayout>
      <AuthHeader
        title="Forgot Password"
        subtitle="Enter your email to receive a reset code"
      />

      <View style={tw`gap-4`}>
        <TextInputField
          name="email"
          control={control}
          label="Email"
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Button
          disabled={isLoading}
          pill
          type="primary"
          text="Continue"
          onPress={onSubmit}
          style={tw`mx-10`}
          loading={isLoading}
        />
      </View>
    </AuthLayout>
  );
}
