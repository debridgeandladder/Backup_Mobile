import type { StyleProp, ViewStyle } from 'react-native';
import type { WebViewNavigation } from 'react-native-webview';
import { create } from 'zustand';

interface WebViewBottomSheetState {
	visible: boolean;
	url: string | null;
	heading: string | null;
	onNavigationStateChange: ((navState: WebViewNavigation) => void) | null;
	onDismiss: (() => void) | null;
	onClose: (() => void) | null;
	style: StyleProp<ViewStyle> | null;
	containerStyle: StyleProp<ViewStyle> | null;
	startInLoadingState: boolean;
	hideCloseButton: boolean;
	show: (options: {
		url: string;
		heading?: string;
		onNavigationStateChange?: (navState: WebViewNavigation) => void;
		onDismiss?: () => void;
		onClose?: () => void;
		style?: StyleProp<ViewStyle>;
		containerStyle?: StyleProp<ViewStyle>;
		startInLoadingState?: boolean;
		hideCloseButton?: boolean;
	}) => void;
	hide: () => void;
}

export const useWebViewBottomSheetStore = create<WebViewBottomSheetState>((set) => ({
	visible: false,
	url: null,
	heading: null,
	onNavigationStateChange: null,
	onDismiss: null,
	onClose: null,
	style: null,
	containerStyle: null,
	startInLoadingState: true,
	hideCloseButton: false,
	show: (options) =>
		set({
			visible: true,
			url: options.url,
			heading: options.heading ?? null,
			onNavigationStateChange: options.onNavigationStateChange ?? null,
			onDismiss: options.onDismiss ?? null,
			onClose: options.onClose ?? null,
			style: options.style ?? null,
			containerStyle: options.containerStyle ?? null,
			startInLoadingState: options.startInLoadingState ?? true,
			hideCloseButton: options.hideCloseButton ?? false,
		}),
	hide: () =>
		set({
			visible: false,
			url: null,
			heading: null,
			onNavigationStateChange: null,
			onDismiss: null,
			onClose: null,
			style: null,
			containerStyle: null,
			startInLoadingState: true,
			hideCloseButton: false,
		}),
}));
