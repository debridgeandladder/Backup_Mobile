import tw from "@/libs/twrnc";
import { UserRole } from '@/modules/auth/types';
import { LoginForm } from '@/modules/auth/types/form-schemas';
import { useLocalSearchParams } from 'expo-router';
import React from "react";
import { View } from 'react-native';
import { useEmailAuth, useProviderAuth } from '../hooks';
import { AuthFooter } from "./auth-footer";
import { AuthForm } from "./auth-form";
import { AuthHeader } from "./auth-header";
import { usePageRole } from "@/hooks";
import { sanitizePhoneNumber } from '@/shared/utils/phone-utils';

export default function LoginScreen({ switchPage = undefined }) {
	const role = usePageRole();
	const roleText = role === UserRole.SERVICE_USER ? "User" : "Provider";

	const { handleEmailLogin } = useEmailAuth();
	const { handleProviderAuth } = useProviderAuth();

	const handleLogin = async (data: LoginForm) => {
		const { email, password, rememberMe } = data;
		
		const isEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
		
		const payload = isEmail 
			? { email, password, rememberMe }
			: { phone_number: sanitizePhoneNumber(email), password, rememberMe };
			
		await handleEmailLogin(payload as any, role);
	};

	const handleProviderPress = (provider: string) => {
		if (!provider) throw new Error('Invalid provider');
		handleProviderAuth(provider.toLocaleLowerCase(), role);
	};

	return (
		<View
			style={tw`flex-1 container py-6`}
		>
			{/* <AuthPageChip currentPage="login" role={role} /> */}
			<AuthHeader title={"Login as " + roleText} role={role} />
			<AuthForm
				type="login"
				onSubmit={handleLogin}
			/>
			<AuthFooter
				topText="Or continue with"
				bottomText="Don't have an account?"
				linkText="Sign up"
				onProviderPress={handleProviderPress}
				url="/auth/role-select"
			/>
		</View>
	);
}
