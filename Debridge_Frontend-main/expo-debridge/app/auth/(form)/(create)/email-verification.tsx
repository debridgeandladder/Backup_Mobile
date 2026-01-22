import { Button } from '@/components';
import { usePrimaryColor } from '@/hooks';
import useFormSubmit from '@/hooks/useFormSubmit';
import tw from '@/libs/twrnc';
import { AuthHeader, AuthLayout, OtpInput } from '@/modules/auth/components';
import { EMAIL_OTP_TIMEOUT_SECONDS } from '@/modules/auth/constants';
import { AuthService } from '@/modules/auth/services';
import { useAuthStore } from '@/modules/auth/store/auth-store';
import { OtpForm, otpSchema } from '@/modules/auth/types/form-schemas';
import { useLoadingOverlayStore, usePromptOverlayStore } from '@/store';
import { useThemeStr } from '@/store/theme-store';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import Animated, { FadeInDown, FadeInUp, FadeOut, ZoomIn } from 'react-native-reanimated';
;

const DEMO_EMAIL = 'user@example.com';

export default function EmailVerificationScreen() {

  const { email, id, emailverified: emailVerified } = useAuthStore(s => s.newUserInfo);
  const setNewUserInfo = useAuthStore(s => s.setNewUserInfo);
  const { show: showLoading, hide: hideLoading } = useLoadingOverlayStore();
  const { show: showPrompt } = usePromptOverlayStore();

  const primary = usePrimaryColor();
  const [hasTimedOut, setHasTimedOut] = useState(false);

  useEffect(() => {
    if (hasTimedOut) return;
    const timer = setTimeout(() => {
      setHasTimedOut(true);
    }, 1000 * EMAIL_OTP_TIMEOUT_SECONDS); //convert to milliseconds
    return () => clearTimeout(timer);
  }, [hasTimedOut]);

  //const showSpam
  useEffect(() => {
    if (emailVerified) return;

    const timer = setTimeout(() => {
      showPrompt(
        'Note',
        "If you can't find the email, please check your spam folder.",
        [{ text: 'OK', style: 'default' }],
        'info'
      );
    }, 2500); //convert to milliseconds

    return () => clearTimeout(timer);

  }, [email])

  const {
    onSubmit: handleVerify,
    isLoading,
    control,
  } = useFormSubmit<OtpForm>({
    schema: otpSchema,
    onValid: async (data) => {
      try {
        console.log('Verify email code:', data.otp, id);
        showLoading('Verifying email...', 'Email Verification');
        const verification = await AuthService.verifyEmail(id!, data.otp);

        if (!verification) {
          throw new Error('Verification failed');
        }

        console.log('Email verified successfully');
        setNewUserInfo({ emailverified: true, });

      } catch (error) {
        hideLoading();
        console.error('Email verification failed:', error);
        showPrompt(
          'Error',
          hasTimedOut ? 'OTP expired. Please press resend code.' :
            'Invalid code. Please check again.',
          [{ text: 'OK', style: 'default' }],
          'error'
        );
      } finally {
        hideLoading();
      }
    },
    defaultErrMsg: 'Invalid characters',
  });

  const handleContinue = () => router.replace('/auth/phone-verification');
  const handleResend = async () => {
    try {
      showLoading('Resending code...', 'Email Verification');
      await AuthService.resendEmailVerification(id!);
      setHasTimedOut(false);
      hideLoading();
      showPrompt(
        'Code Resent',
        'A new verification code has been sent to your email.\n\nIf you can\'t find the email, please check your spam folder.',
        [{ text: 'OK', style: 'default' }]
      );
      return true;
    } catch (error) {
      hideLoading();
      showPrompt(
        'Resend Failed',
        error instanceof Error ? error.message : 'Failed to resend verification code. Please try again.',
        [{ text: 'OK', style: 'default' }],
        'error'
      );
      return false;
    }
  }

  const theme = useThemeStr()
  return (
    <AuthLayout>
      <AuthHeader
        title={
          emailVerified ? 'Email Verified'
            :
            "Verify Email Address"
        }
        subtitle={
          emailVerified ? undefined
            :
            `We've sent a verification code to your email\n${email || DEMO_EMAIL}`}
        centered
      />

      {emailVerified ? (
        <Animated.View key={emailVerified + 'VV'} entering={ZoomIn.delay(400)} exiting={FadeOut.duration(250)} style={tw`items-center my-6`}>
          <Ionicons name="checkmark-circle" size={72} color={tw.color(primary)} />
        </Animated.View>
      ) : (
        <Animated.View
          entering={FadeInDown.duration(400)}
          exiting={FadeOut.duration(250)}
        >
          <OtpInput
            length={6}
            onComplete={handleVerify}
            resendText="Resend code"
            timer={EMAIL_OTP_TIMEOUT_SECONDS} // 4.5 minutes
            onResend={handleResend}
            control={control}
            name={'otp'}
          />
        </Animated.View>)}

      <Animated.View entering={FadeInUp.delay(1250)}
        key={emailVerified ? 'verified-continue' : 'not-verified-key'}
      >
        <Button
          text={emailVerified ? 'Continue' : 'Verify'}
          style={tw`mt-10 mx-10 `}
          pill
          type={theme === 'dark' ? 'normal' : 'primary'}
          loading={isLoading}
          onPress={emailVerified ? handleContinue : handleVerify}
        /></Animated.View>
    </AuthLayout>
  );
} 
