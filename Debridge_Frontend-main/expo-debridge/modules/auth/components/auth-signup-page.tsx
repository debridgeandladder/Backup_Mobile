import tw from "@/libs/twrnc";
import { useAuthStore } from '@/modules/auth/store/auth-store';
import { UserRole } from '@/modules/auth/types';
import { SignupForm } from '@/modules/auth/types/form-schemas';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from "react";
import { View } from 'react-native';
import { useProviderAuth } from '../hooks';
import { AuthFooter } from "./auth-footer";
import { AuthForm } from "./auth-form";
import { AuthHeader } from "./auth-header";
import { useLoadingOverlay } from "@/store";
import { AuthService } from "../services";
import { usePageRole } from "@/hooks";

export default function SignupScreen({ switchPage = undefined }) {
  const role = usePageRole();
  const setNewUserInfo = useAuthStore(s => s.setNewUserInfo);
  const router = useRouter();
  const { handleProviderAuth } = useProviderAuth();
  const Loader = useLoadingOverlay();
  const saveEmailAndNavigate = (email: string) => {
    setNewUserInfo({
      email: email,
      provider: 'email',
      role
    });
    router.navigate('/auth/create-password');
  };

  const navigateToLogin = (email: string) => {
    //@ts-ignore
    router.replace('/auth/auth?mode=login&email=' + email);

    //@ts-ignore
    switchPage?.(1);
  };
  const handleSignup = (data: SignupForm) => {
    const email = data.email.trim().toLowerCase();
    Loader.show('', '');
    AuthService.emailExists(email).then(exists => {
      if (!exists) throw new Error();// trigger catch block
      navigateToLogin(email);
    }).catch(e => {
      saveEmailAndNavigate(email);
    }).finally(() => Loader.hide());
  };

  const handleProviderPress = (provider: { name: string; image: any; text: string }) => {
    // Google signin returns LoginResponse, so handle it as login (with verification checks)
    handleProviderAuth(provider, role);
  };

  return (
    <View
      style={tw`flex-1 container py-6`}
    >
      <AuthHeader title={"Sign up as " + (role === UserRole.SERVICE_USER ? 'User' : 'Provider')} role={role} />
      <AuthForm type="signup" onSubmit={handleSignup} />
      <AuthFooter
        topText="Or register with"
        bottomText="Already have an account?"
        linkText="Log In"
        url="/auth/(form)/login"
        onProviderPress={handleProviderPress}
      />
    </View>
  );
}

