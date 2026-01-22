import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import * as SplashScreen from "expo-splash-screen";
import { Stack } from "expo-router";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import {
	Inter_400Regular,
	Inter_400Regular_Italic,
	Inter_500Medium,
	Inter_500Medium_Italic,
	Inter_600SemiBold,
	Inter_700Bold,
	Inter_800ExtraBold,
	Inter_900Black,
} from "@expo-google-fonts/inter";
import {
	Poppins_700Bold,
	Poppins_800ExtraBold,
	Poppins_900Black,
	useFonts,
} from "@expo-google-fonts/poppins";
import { LoadingOverlay, PromptOverlay, WebViewBottomSheet } from "@/components";
import { ReactQueryProvider } from "@/libs/react-query";
import { ConfiguredToast } from "@/libs/toast";
import tw from "@/libs/twrnc";
import { initAxiosAuth } from "../modules/auth/libs/axios-auth";
import { initErrorHandler } from "@/shared/libs/axios";
import api from "@/shared/libs/axios";
import { useSettingsStore, useThemeStore } from "@/store";
import { View } from "react-native";

SplashScreen.setOptions({ fade: true });
SplashScreen.preventAutoHideAsync(); // optional, to hold splash until fonts load
export default function RootLayout() {
	const [fontsLoaded] = useFonts({
		Inter_400Regular,
		Inter_500Medium_Italic,
		Inter_400Regular_Italic,
		Inter_500Medium,
		Inter_600SemiBold,
		Inter_700Bold,
		Inter_800ExtraBold,
		Poppins_700Bold,
		Poppins_800ExtraBold,
		Poppins_900Black,
		Inter_900Black,
	});
	const loadTheme = useThemeStore((s) => s.initTheme);
	const loadSettings = useSettingsStore((s) => s.loadSettings);

	initAxiosAuth(api);
	initErrorHandler(api);

	useEffect(() => {
		loadTheme();
		loadSettings();
	}, [loadTheme, loadSettings]);

	useEffect(() => {
		if (fontsLoaded) {
			SplashScreen.hideAsync();
		}
	}, [fontsLoaded]);

	if (!fontsLoaded) <View />

	return (
		<ReactQueryProvider >
			<View style={tw`flex-1`}>
				<GestureHandlerRootView style={{ flex: 1 }}>
					<BottomSheetModalProvider>
						<View style={tw`flex-1`}>
							<Stack
								//initialRouteName="auth"
								screenOptions={{
									headerShown: false,
									contentStyle: { backgroundColor: "bg-primary" },
									animation: "fade",
									animationTypeForReplace: "push",
								}}
							>
								<Stack.Screen
									name="index"
									options={{
										animation: "simple_push",
										animationDuration: 500,
									}}
								/>
								{/* <Stack.Screen
                name="+not-found"
                options={{
                  animation: "simple_push",
                  headerShown:true,
                  title:'WIP',
                  headerBackTitle:'',
                  headerBackButtonDisplayMode:'minimal',
                  animationDuration: 500,
                }}
              /> */}
							</Stack>


							{/*
              < Button
                onPress={() => { router.push('/_sitemap') }}
              > TOGGLE_DEBUG_SITEMAPP </Button>
*/}
						</View>

						<LoadingOverlay />
						<PromptOverlay />
						<WebViewBottomSheet />
					</BottomSheetModalProvider>
				</GestureHandlerRootView>
			</View>
			<SafeAreaView edges={{ top: 'maximum' }} style={[tw`py-8 flex-1 w-full h-full absolute top-0 left-0`, {
				pointerEvents: "none",
			}]}>
				<ConfiguredToast />
			</SafeAreaView>
		</ReactQueryProvider>
	);
}
