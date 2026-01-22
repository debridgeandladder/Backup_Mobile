import { Button } from '@/components';
import useFormSubmit from '@/hooks/useFormSubmit';
import { AuthHeader, AuthLayout, OtpInput } from '@/modules/auth/components';
import { usePasswordResetMutation, usePasswordResetRequestMutation } from '@/modules/auth/hooks/useAuthApi';
import { useAuthStore } from '@/modules/auth/store/auth-store';
import { otpSchema, ResetOtpForm, resetOtpSchema } from '@/modules/auth/types/form-schemas';
import { useLoadingOverlay, usePromptOverlay } from '@/store';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import tw from 'twrnc';

export default function ResetPasswordOtpScreen() {
  const resetEmail = useAuthStore(s => s.resetEmail);
  const resetNewPassword = useAuthStore(s => s.resetNewPassword);
  const { mutateAsync: requestReset, isPending: isRequestPending } = usePasswordResetRequestMutation();
  const { mutateAsync: confirmReset, isPending: isConfirmPending } = usePasswordResetMutation();


  const Alert = usePromptOverlay();
  const Lodaing = useLoadingOverlay();

  const handleVerify = async (data: ResetOtpForm) => {
    const payload = {
      email: resetEmail as string,
      otp: data.otp,
      newPassword: resetNewPassword as string,
    } as Record<string, unknown>;
    try {
      Lodaing.show('Resetting Password', 'Resetting your password');
      await confirmReset(payload);
      Lodaing.hide();
      Alert.show('Success', 'Your password has been changed', [
        {
          text: 'OK',
          style: 'default',
          onPress: () => router.push('/auth/role-select'),
        },
      ], 'success');
    } catch (err) {
      Lodaing.hide();
      Alert.show('Failed to Reset Password', 'An error occured while resetting your password', undefined, 'error');
    } finally {
      Lodaing.hide();
    }
  };

  const handleResend = async () => {
    if (resetEmail) {
      await requestReset({ email: resetEmail });
    }
    return true;
  };

  const { isLoading: isLoadingForm, control, onSubmit } = useFormSubmit<ResetOtpForm>({
    schema: otpSchema,
    onValid: handleVerify,
  })

  const isLoading = isLoadingForm || isRequestPending || isConfirmPending;

  return (
    <AuthLayout>
      <AuthHeader
        title="Confirm Your Reset"
        subtitle={"Enter the 6-digit code sent to " + (resetEmail || '')}
      />

      <View style={tw`gap-6`}>
        <OtpInput
          length={6}
          onComplete={otp => handleVerify({ otp })}
          timer={60 * 10}
          name='otp'
          control={control}
          resendText={"Send code again"}
          //@ts-ignore
          resendLoading={isRequestPending}
          onResend={isRequestPending ? undefined : handleResend}
        />

        <Button
          text="Confirm Change"
          type="primary"
          pill
          loading={isLoading}
          onPress={onSubmit}
        />
      </View>
    </AuthLayout>
  );
} 
