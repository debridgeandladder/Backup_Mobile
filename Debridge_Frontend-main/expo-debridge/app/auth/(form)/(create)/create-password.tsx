import { Button, TextInputField } from '@/components';
import { useFormSubmit } from '@/hooks';
import tw from '@/libs/twrnc';
import { AuthHeader, AuthLayout, AuthStepsProgress } from '@/modules/auth/components';
import { DEFAULT_USER } from '@/modules/auth/constants';
import { useAuthStore } from '@/modules/auth/store/auth-store';
import { ConfirmPasswordForm, passwordAndConfirmSchema } from '@/modules/auth/types/form-schemas';
import { useThemeStr } from '@/store/theme-store';
import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

export default function CreatePasswordScreen() {
	console.log("REACHED CREATE PASSWORD PAGE")
	const setNewUserInfo = useAuthStore(s => s.setNewUserInfo)
	const savePasswordInContext = (data: ConfirmPasswordForm) => {
		// Handle password confirmation logic here
		console.log('Password created', data);
		setNewUserInfo({
			password: data.password
		})

		//api.post(endpoints.createUser)
		router.push('/auth/profile');
	}
	const { control, onSubmit, formState: { isSubmitting } } = useFormSubmit({
		schema: passwordAndConfirmSchema,
		onValid: savePasswordInContext,
		defaultValues: {
			confirmPassword: DEFAULT_USER.password,
			password: DEFAULT_USER.password
		}
	});


	const theme = useThemeStr()
	return (
		<AuthLayout>
			<AuthStepsProgress />
			<AuthHeader title="Create Password" />

			<View style={tw`gap-2`}>
				<TextInputField
					name="password"
					control={control}
					label="Password"
					placeholder="Enter new password"
					autoComplete='new-password'
					secureTextEntry
				/>
				<TextInputField
					name="confirmPassword"
					control={control}
					label="Confirm Password"
					placeholder="Re-enter your password"
					autoComplete='password'
					secureTextEntry
				/>
				<View style={tw`mt-5 px-10 `}>
					<Button pill
						text="Continue"
						type={theme === 'dark' ? 'normal' : 'primary'}
						onPress={onSubmit}
						loading={isSubmitting}
					/>
				</View>
			</View>
		</AuthLayout>
	);
} 
