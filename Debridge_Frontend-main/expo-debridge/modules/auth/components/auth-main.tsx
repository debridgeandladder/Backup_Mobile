import { Chips } from "@/components";
import tw from "@/libs/twrnc";
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef } from "react";
import { KeyboardAvoidingView, ScrollView, View } from 'react-native';
import PagerView from 'react-native-pager-view';
import LoginScreen from "./auth-login-page";
import SignupScreen from "./auth-signup-page";
import { UserRole } from "../types";
import { Use } from "react-native-svg";
import { SafeAreaView } from "react-native-safe-area-context";
import { useThemeStr } from "@/store";
import AuthScreenHeader from "./auth-screen-header";
import BgGradient from "@/components/bg-gradient";
;


const options = [
  {
    value: 0,
    display: 'Sign Up',
  },
  {
    value: 1,
    display: 'Log In',
  },
];

export default function AuthMainComponent({ }) {
  const pagerRef = useRef<PagerView>(null);
  const router = useRouter();
  const params = useLocalSearchParams();
  const theme = useThemeStr()
  const role = useLocalSearchParams().role as UserRole || UserRole.SERVICE_USER;
  const isProvider = role === UserRole.SERVICE_PROVIDER;



  const login = params.mode === 'login'

  const handlePageSelected = (event: any) => {
    console.log("AUTH INITIAL PARAMS", params)
    const selectedPage = event.nativeEvent.position;
    const mode = selectedPage === 0 ? 'signup' : 'login';
    params['mode'] = mode
    console.log("AUTH MAIN PAGE SELECTED", params)
    router.setParams(params);
  };

  const navigateToPage = (idx: any) => {
    pagerRef.current?.setPage(Number(idx))
  }


  useEffect(() => {
    if (params.mode === 'login')
      navigateToPage(1);
    else {
      navigateToPage(0);
      router.setParams({ mode: 'signup' })
    }
  }, [params.mode])

  return (
    <>
      {isProvider && <BgGradient
        to={tw.color('white')}
        from={tw.color('page-light')}

      />}
      <SafeAreaView edges={{ bottom: 'maximum', top: 'maximum' }} style={tw`flex-1`}>
        <KeyboardAvoidingView
          style={tw`flex-1`}
          behavior='padding'
        >

          <AuthScreenHeader showTagline typewriter />
          <ScrollView style={tw`flex-1`} contentContainerStyle={tw`flex-grow`}>
            <View style={tw`container mx-20 pt-6 pb-4`}>
              <Chips
                active={login ? 1 : 0}
                onSelect={navigateToPage}
                options={options}
              />
            </View>
            <PagerView
              ref={pagerRef}
              style={tw`flex-1`}
              initialPage={login ? 1 : 0}
              onPageSelected={handlePageSelected}
            >
              <View key="signup">
                <SignupScreen switchPage={navigateToPage} />
              </View>
              <View key="login">
                <LoginScreen />
              </View>
            </PagerView>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}

