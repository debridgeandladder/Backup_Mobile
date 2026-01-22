import { Button, TextInputField } from '@/components';
import useFormSubmit from '@/hooks/useFormSubmit';
import { showToast } from '@/libs';
import { AuthHeader } from '@/modules/auth/components';
import { useUpdateServiceProvider } from '@/modules/profile/hooks/useProfile';
import { sanitizePhoneNumber } from '@/shared/utils/phone-utils';
import { useLoadingOverlay, usePromptOverlayStore, useUserStore } from '@/store';
import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import tw from 'twrnc';
import { z } from 'zod';
import { goBackOrGoHome } from '@/utils';

const changePhoneSchema = z.object({
	phone: z.string().regex(/^\+?\d{10,15}$/, 'Invalid phone number'),
});

export default function ChangePhoneScreen() {
	const Alert = usePromptOverlayStore();
	const Loading = useLoadingOverlay();
	const profile = useUserStore((s) => s.profile);
	const { mutateAsync: updatePhone, isPending } = useUpdateServiceProvider();

	const handleProceed = async (data: { phone: string }) => {
		Alert.show(
			'Confirm Change',
			'Are you sure you want to change your phone number?',
			[
				{ text: 'Cancel' },
				{
					text: 'Yes',
					onPress: async () => {
						try {
							Loading.show('Updating phone number', 'Changing Phone Number');
							await updatePhone({ phone_number: sanitizePhoneNumber(data.phone) });
							Loading.hide();
							showToast({ text1: 'Success', text2: 'Phone number changed successfully' });
							goBackOrGoHome();
						} catch (error) {
							Loading.hide();
							Alert.show('Error', error instanceof Error ? error.message : 'An error occurred', undefined, 'error');
						}
					},
				},
			]
		);
	};

	const {
		control,
		onSubmit,
		isLoading: formIsLoading,
	} = useFormSubmit({
		schema: changePhoneSchema,
		onValid: handleProceed,
		defaultErrMsg: 'Please enter a valid phone number',
		defaultValues: {
			phone: profile?.phone_number || '',
		},
	});

	return (
		<View style={tw`flex-1`}>
			<AuthHeader
				title="Change Phone Number"
				subtitle="Enter your new phone number"
			/>

			<View style={tw`gap-4 mt-6`}>
				<TextInputField
					name="phone"
					control={control}
					label="Enter new phone number"
					placeholder="Enter your new phone number"
					keyboardType="phone-pad"
				/>

				<Button
					disabled={formIsLoading || isPending}
					pill
					type="primary"
					text="Change Phone Number"
					onPress={onSubmit}
					style={tw`mx-10`}
					loading={formIsLoading || isPending}
				/>
			</View>
		</View>
	);
}
