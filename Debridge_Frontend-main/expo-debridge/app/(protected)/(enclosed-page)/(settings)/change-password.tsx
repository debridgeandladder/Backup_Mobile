import { Button, TextInputField } from '@/components';
import useFormSubmit from '@/hooks/useFormSubmit';
import { showToast } from '@/libs';
import { AuthHeader, OtpInput } from '@/modules/auth/components';
import { usePasswordResetMutation, usePasswordResetRequestMutation } from '@/modules/auth/hooks/useAuthApi';
import { passwordAndConfirmSchema } from '@/modules/auth/types';
import { useLoadingOverlay, usePromptOverlayStore, useUserStore } from '@/store';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { View } from 'react-native';
import tw from 'twrnc';
import { z } from 'zod';
import { goBackOrGoHome } from '@/utils';

const resetPasswordSchema = z.object({
  otp: z.string().min(6, 'OTP must be 6 digits'),
}).and(passwordAndConfirmSchema);

export default function ChangePasswordScreen() {
  const [showOtpForm, setShowOtpForm] = useState(false);
  const Alert = usePromptOverlayStore();
  const Loading = useLoadingOverlay();
  const user = useUserStore((s) => s.profile);
  const passwordResetRequestMutation = usePasswordResetRequestMutation();
  const passwordResetMutation = usePasswordResetMutation();

  const handleSendOtp = async () => {
    if (!user?.email) return;

    try {
      Loading.show('Sending OTP', 'Requesting Password Reset');
      await passwordResetRequestMutation.mutateAsync({ email: user.email });
      Loading.hide();
      setShowOtpForm(true);
      showToast({ text1: 'OTP Sent', text2: 'Check your email for the reset code' });
    } catch (err) {
      Loading.hide();
      Alert.show('Failed to send OTP', 'Error');
    }
  };

  const handleResetPassword = async (data: { otp: string; password: string; confirmPassword: string }) => {
    if (!user?.email) return;

    try {
      Loading.show('Resetting Password', 'Changing Password');
      await passwordResetMutation.mutateAsync({
        email: user.email,
        otp: data.otp,
        newPassword: data.password,
      });
       Loading.hide();
       showToast({ text1: 'Success', text2: 'Password changed successfully' });
       goBackOrGoHome();
    } catch (err) {
      Loading.hide();
      Alert.show('Failed to reset password', 'Error');
    }
  };

  const {
    control,
    onSubmit,
    isLoading: formIsLoading,
  } = useFormSubmit({
    schema: resetPasswordSchema,
    onValid: handleResetPassword,
    defaultErrMsg: 'Please fill in all fields correctly',
  });

  if (!showOtpForm) {
    return (
      <View style={tw`flex-1`}>
        <AuthHeader
          title="Change Password"
          subtitle="Reset your password via email verification"
        />

        <View style={tw`gap-4 mt-6`}>
          <Button
            pill
            type="primary"
            text="Reset my password"
            onPress={handleSendOtp}
            style={tw`mx-10`}
            loading={passwordResetRequestMutation.isPending}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={tw`flex-1`}>
      <AuthHeader
        title="Reset Password"
        subtitle="Enter the OTP sent to your email and your new password"
      />

      <View style={tw`gap-4 mt-6`}>
        <OtpInput
          length={6}
          name="otp"
          control={control}
          timer={60 * 10}
          resendText="Resend OTP"
          onResend={handleSendOtp}
          resendLoading={passwordResetRequestMutation.isPending}
        />

        <TextInputField
          name="password"
          control={control}
          label="New Password"
          placeholder="Enter your new password"
          secureTextEntry
        />

        <TextInputField
          name="confirmPassword"
          control={control}
          label="Confirm New Password"
          placeholder="Confirm your new password"
          secureTextEntry
        />

        <Button
          disabled={formIsLoading}
          pill
          type="primary"
          text="Reset Password"
          onPress={onSubmit}
          style={tw`mx-10`}
          loading={formIsLoading}
        />
      </View>
    </View>
  );
}
