import { Button, Checkbox, TextInputField } from '@/components';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import { useFormSubmit } from '@/hooks';
import tw from '@/libs/twrnc';
import { useThemeStr } from '@/store/theme-store';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { DEFAULT_USER } from '../constants/';
import { UserRole } from '../types';
import { loginSchema, signupSchema } from '../types/form-schemas';
import { useAuthStore } from '../store/auth-store';
import { usePrimaryColor, } from "@/hooks/useThemeStyles";

type AuthFormType = 'login' | 'signup';

interface AuthFormProps {
	type: AuthFormType;
	onSubmit: (data: any) => void;
	loading?: boolean;
}



const SITE_URL = 'http://www.bridgexng.com' as any

export const AuthForm = ({
	type,
	onSubmit,
}: AuthFormProps) => {
	const router = useRouter();
	const isLogin = type === 'login';
	const schema = isLogin ? loginSchema : signupSchema;

	const emailParam = useLocalSearchParams().email;
	const newUserEmail = useAuthStore(s => s.newUserInfo?.email);

	const presetEmail = newUserEmail || emailParam || DEFAULT_USER.email;

	const {
		control,
		getValues,
		isLoading: loading,
		onSubmit: submitFn,
	} = useFormSubmit({
		schema,
		onValid: onSubmit,
		defaultErrMsg: 'Registration Error',
		defaultValues: {
			email: presetEmail,
			password: DEFAULT_USER.password,
			rememberMe: true
		}
	});



	const theme = useThemeStr()

	const role = useAuthStore(s => s.newUserInfo?.role) || useLocalSearchParams().role as UserRole || UserRole.SERVICE_USER;
	const primary = usePrimaryColor();
	const nextRole = role === UserRole.SERVICE_USER ? UserRole.SERVICE_PROVIDER : UserRole.SERVICE_USER;
	const nextRoleTitle = role === UserRole.SERVICE_USER ? 'Provider' : 'User';

	return (
		<View style={tw` w-full flex-grow gap-5`}>
			<View style={tw`w-full flex-grow flex-col gap-1`}>
				{/*!isLogin && (
          <TextInputField
            name="fullName"
            control={control}
            label="Full Name"
            placeholder="Enter your full name"
            autoComplete='name'
          /o
        )*/}

				<TextInputField
					name="email"
					control={control}
					label="Email or Phone Number"
					autoComplete='email'
					placeholder="Enter your email or phone number"
					keyboardType="default"
					autoCapitalize="none"
				/>
				{isLogin ? (<>
					<TextInputField
						name="password"
						control={control}
						label="Password"
						autoComplete='current-password'
						placeholder={isLogin ? "Enter your password" : 'Create a password'}
						secureTextEntry
					/>

					<View style={tw`flex-row justify-between items-center gap-2`}>
						<Checkbox
							name="rememberMe"
							control={control}
							label="Remember me"
						/>

						<TouchableOpacity onPress={() => {
							router.push({
								pathname: "/auth/forgot-password",
								params: {
									email: getValues('email')
								}
							});
						}}>
							<Text style={tw`text-paragraph-${theme} font-medium`}>
								Forgot Password?
							</Text>
						</TouchableOpacity>
					</View>
				</>
				) : (
					<View>
						<Text style={tw`text-sm text-paragraph-${theme} mt-2 centered text-center`}>
							By clicking <Text style={tw`font-medium`}>Continue</Text>, you agree to our{' '}
							<Link href={SITE_URL + "/terms"} style={tw`underline text-sm`}>
								Terms of Service
							</Link>
							{' '}and{' '}
							<Link href={SITE_URL + "/privacy"} style={tw`underline text-sm`}>
								Privacy Policy
							</Link>.
						</Text>
					</View>
				)}
			</View>
			<Animated.View entering={FadeInDown} style={tw`px-10 pb-6 gap-4`}>
				{false && !isLogin && <TouchableOpacity onPress={() => router.replace(`/auth/signup?role=${nextRole}`)}>
					<Text style={tw`text-center text-${primary}-${theme}  text-sm+`}>
						Switch to <Text style={tw`font-bold-2`}>Service {nextRoleTitle}?</Text>
					</Text>
				</TouchableOpacity>}
				<Button
					pill
					type={theme === 'dark' ? 'normal' : `primary`}
					text={isLogin ? 'Login' : 'Continue'}
					style={tw.style(
						`mt-[5%] font-bold`,
					)}
					onPress={submitFn}
					loading={!!loading}
				/>

			</Animated.View>
		</View>
	);
}; 
