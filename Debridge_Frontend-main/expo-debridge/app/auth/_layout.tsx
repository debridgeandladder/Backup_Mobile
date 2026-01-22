import tw from '@/libs/twrnc';
import { Stack } from "expo-router";
import React from "react";
import { StatusBar } from 'react-native';

export default function AuthPageLayout() {
	return (
		<>
			<StatusBar barStyle='dark-content' backgroundColor={tw.color('primary')} />
			<Stack screenOptions={{
				headerShown: false,
				contentStyle: tw`bg-primary`,
				animation: 'slide_from_right'
			}}
			>
				<Stack.Screen name='index' options={{ animation: 'fade', animationTypeForReplace: 'push', }} />
				<Stack.Screen name='role-select' />
			</Stack>
		</>
	);
}



