import { logMessage } from '@/libs';
import tw from '@/libs/twrnc';
import { useThemeStrs } from '@/store/theme-store';
import { useWebViewBottomSheetStore } from '../store/webview-bottom-sheet-store';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleProp, Text as RNText, TouchableOpacity, View, ViewStyle } from 'react-native';
import { WebView, WebViewNavigation } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';
import CustomBottomSheetModal from './custom-bottom-sheet-modal';
import { usePrimaryColor } from '../hooks';

export interface WebViewBottomSheetProps {
	visible: boolean;
	url: string;
	heading?: string;
	onNavigationStateChange?: (navState: WebViewNavigation) => void;
	onDismiss?: () => void;
	onClose?: () => void;
	style?: StyleProp<ViewStyle>;
	containerStyle?: StyleProp<ViewStyle>;
	startInLoadingState?: boolean;
	hideCloseButton?: boolean;
}

const WebViewBottomSheetBase = ({
	visible,
	url,
	heading,
	onNavigationStateChange,
	onDismiss,
	onClose,
	style,
	containerStyle,
	startInLoadingState = true,
	hideCloseButton = false,
}: WebViewBottomSheetProps) => {
	const webviewRef = useRef<WebView>(null);
	const [loading, setLoading] = useState(startInLoadingState);

	const { theme2 } = useThemeStrs();

	useEffect(() => {
		if (visible) {
			setLoading(startInLoadingState);
		}
	}, [visible, startInLoadingState]);

	const handleNavigationStateChange = (navState: WebViewNavigation) => {
		logMessage('WEBVIEW_NAVIGATION', 'url', { url: navState.url });
		onNavigationStateChange?.(navState);
	};

	const handleLoadEnd = () => {
		setLoading(false);
	};

	const handleClose = () => {
		console.log("CLOSE");
		onClose?.();
		onDismiss?.();
	};

	const primary = usePrimaryColor();
	return (
		<CustomBottomSheetModal
			visible={visible}
			onClose={handleClose}
			snapPoints={['60%', '100%']}
			index={1}
			style={style}
			containerStyle={containerStyle}
		>
			<BottomSheetScrollView contentContainerStyle={tw`flex-1`} style={tw`flex-1`}>
				<View style={tw`flex-1 pb-6`}>
					<View style={tw`flex-row justify-center items-center px-4 py-2`}>
						{heading && <RNText style={tw`flex-1 font-bold text-lg text-paragraph-${theme2}`}>{heading}</RNText>}
						{!hideCloseButton && (
							<TouchableOpacity
								style={tw`w-10 h-10 items-center justify-center rounded-full bg-sub-paragraph-${theme2}/20`}
								onPress={handleClose}
							>
								<Ionicons
									color={tw.color(`sub-paragraph-${theme2}`)}
									name='close'
									size={20}
								/>
							</TouchableOpacity>
						)}
					</View>

					{loading && (
						<View style={[tw`absolute inset-0 items-center justify-center z-10 bg-white/50`, { pointerEvents: "none" }]}>
							<ActivityIndicator size='large' color={tw.color(`${primary}-${theme2}`)} />
						</View>
					)}

					<WebView
						ref={webviewRef}
						userAgent="Mozilla/5.0 (Linux; Android 8.0; Pixel 2 Build/OPD3.170816.012) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/93.0.4577.82 Mobile Safari/537.36"
						source={{ uri: url }}
						style={tw`flex-1 rounded-2xl`}
						onLoadEnd={handleLoadEnd}
						onNavigationStateChange={handleNavigationStateChange}
						setDisplayZoomControls={false}
						setBuiltInZoomControls={false}
						javaScriptEnabled={true}
						domStorageEnabled={true}
						geolocationEnabled={false}
						allowsInlineMediaPlayback={true}
						mediaPlaybackRequiresUserAction={false}
					/>
				</View>
			</BottomSheetScrollView>
		</CustomBottomSheetModal>
	);
};

export default function WebViewBottomSheet() {
	const { hide, visible, url, heading, onNavigationStateChange, onClose, style, containerStyle, startInLoadingState, hideCloseButton } = useWebViewBottomSheetStore();

	if (!url) return null;
	const handleClose = () => {
		hide();
		onClose?.();
	}
	return (
		<WebViewBottomSheetBase
			visible={visible}
			url={url}
			heading={heading ?? undefined}
			onNavigationStateChange={onNavigationStateChange ?? undefined}
			onClose={handleClose}
			style={style ?? undefined}
			containerStyle={containerStyle ?? undefined}
			startInLoadingState={startInLoadingState}
			hideCloseButton={hideCloseButton}
		/>
	);
}
