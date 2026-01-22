import { Button } from '@/components';
import { usePrimaryColor } from '@/hooks';
import useFormSubmit from '@/hooks/useFormSubmit';
import tw from '@/libs/twrnc';
import { AuthHeader, AuthLayout, OtpInput } from '@/modules/auth/components';
import { EmailAuthService, TokenManager } from '@/modules/auth/services';
import { UserRoleStorage } from '@/modules/auth/services/user-role-storage';
import { handlePostLogin } from '@/modules/auth/utils/post-login-handler';
import { useSendPhoneOtpMutation, useVerifyPhoneOtpMutation } from '@/modules/auth/hooks/useAuthApi';
import { useAuthStore } from '@/modules/auth/store/auth-store';
import { OtpForm, otpSchema } from '@/modules/auth/types/form-schemas';
import { useLoadingOverlayStore, usePromptOverlayStore } from '@/store';
import { formatPhoneNumber } from '@/utils/phone-utils';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import Animated, { FadeInDown, FadeOut } from 'react-native-reanimated';

const DEMO_PHONE = '+234 123 4567 890';

export default function PhoneVerificationScreen() {
	const { phone_number, phoneverified } = useAuthStore(s => s.newUserInfo);
	const setNewUserInfo = useAuthStore(s => s.setNewUserInfo);
	const { show: showLoading, hide: hideLoading } = useLoadingOverlayStore();
	const { show: showPrompt } = usePromptOverlayStore();

	const sendPhoneOtp = useSendPhoneOtpMutation();
	const verifyPhoneOtp = useVerifyPhoneOtpMutation();

	const {
		onSubmit: handleVerify,
		isLoading,
		control,
	} = useFormSubmit<OtpForm>({
		schema: otpSchema,
		onValid: async (data) => {
			try {
				showLoading('Verifying phone...', 'Phone Verification');
				await verifyPhoneOtp.mutateAsync({ phone_number: phone_number!, otp: data.otp });
				setNewUserInfo({ phoneverified: true });

				const credentials = await TokenManager.getCredentials();
				const savedRole = await UserRoleStorage.getRole();

				if (credentials && savedRole) {
					showLoading('Logging in...', 'Auto Login');
					const loginResult = await EmailAuthService.loginWithEmail({
						email: credentials.email,
						password: credentials.password,
						role: savedRole,
					});
					await handlePostLogin(loginResult, savedRole);
				} else {
					router.replace('/auth/registration-complete');
				}
			} catch (error) {
				hideLoading();
				showPrompt(
					'Verification Failed',
					error instanceof Error ? error.message : 'Phone verification failed. Please try again.',
					[{ text: 'OK', style: 'default' }],
					'error'
				);
			} finally {
				hideLoading();
			}
		},
		defaultErrMsg: 'Invalid OTP',
	});

	const handleResend = async () => {
		try {
			showLoading('Resending code...', 'Phone Verification');
			await sendPhoneOtp.mutateAsync({ phone_number: phone_number! });
			hideLoading();
			showPrompt(
				'Code Resent',
				'A new verification code has been sent to your phone.',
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
	};

	const handleContinue = async () => {
		router.replace('/auth/registration-complete');
	};

	if (!phone_number) {
		router.replace('/auth/profile');
		return null;
	}

	const primary = usePrimaryColor();

	const displayPhone = phone_number ? formatPhoneNumber(phone_number) : DEMO_PHONE;

	return (
		<AuthLayout>
			<AuthHeader
				title={phoneverified ? "Number Verfified" : "Verify Phone Number"}
				subtitle={phoneverified ? '' : `We've sent a verification code to your phone\n${displayPhone}`}
				centered
			/>
			{phoneverified ? (
				<Animated.View entering={FadeInDown.duration(400)} exiting={FadeOut.duration(250)} style={tw`items-center my-6`}>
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
						timer={60 * 5}
						onResend={handleResend}
						control={control}
						name={'otp'}
					/>
				</Animated.View>
			)}
			<Button
				text={phoneverified ? 'Continue' : 'Verify'}
				style={tw`mt-10 mx-10 `}
				pill
				type='primary'
				loading={isLoading}
				onPress={phoneverified ? handleContinue : handleVerify}
			/>
		</AuthLayout>
	);
} 
