import { Button, TextInputField } from '@/components';
import useFormSubmit from '@/hooks/useFormSubmit';
import tw from '@/libs/twrnc';
import { AuthHeader, AuthLayout } from '@/modules/auth/components';
import { usePasswordResetRequestMutation } from '@/modules/auth/hooks/useAuthApi';
import { useAuthStore } from '@/modules/auth/store/auth-store';
import { ResetPasswordForm, resetPasswordSchema } from '@/modules/auth/types/form-schemas';
import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

export default function ResetCreateNewPasswordScreen() {
    const resetEmail = useAuthStore(s => s.resetEmail);
    const setResetNewPassword = useAuthStore(s => s.setResetNewPassword);

    const proceedToOtp = async (data: ResetPasswordForm) => {
        setResetNewPassword(data.password);
        router.push('/auth/reset-password-otp');
    };

    const { control, onSubmit, formState: { isSubmitting } } = useFormSubmit<ResetPasswordForm>({
        schema: resetPasswordSchema,
        onValid: proceedToOtp,
    });

    return (
        <AuthLayout>
            <AuthHeader
                title="Reset Your Password"
                subtitle={`You're almost there. Create a strong new password.`}
            />

            <View style={tw`gap-2`}>
                <TextInputField
                    name="password"
                    control={control}
                    label="New Password"
                    placeholder="Enter new password"
                    autoComplete='new-password'
                    secureTextEntry
                />
                <TextInputField
                    name="confirmPassword"
                    control={control}
                    label="Confirm New Password"
                    placeholder="Re-enter your new password"
                    autoComplete='password'
                    secureTextEntry
                />
                <View style={tw`mt-5 px-10 `}>
                    <Button
                        pill
                        type='primary'
                        onPress={onSubmit}
                        text="Change Password"
                        disabled={isSubmitting}
                        loading={isSubmitting}
                    />
                </View>
            </View>
        </AuthLayout>
    );
}


