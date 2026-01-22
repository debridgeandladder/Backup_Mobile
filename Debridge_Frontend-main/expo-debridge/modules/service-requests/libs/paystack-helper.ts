import { WebViewNavigation } from 'react-native-webview';
import { logMessage } from '@/libs';

export interface PaystackCallbackParams {
	reference: string;
	trxref: string;
	status: 'success' | 'failed' | 'abandoned' | string;
	[key: string]: string;
}

const PAYSTACK_CALLBACK_URL = 'https://example.com/payment/callback';

export const isPaystackCallback = (url: string): boolean => {
	return url.includes(PAYSTACK_CALLBACK_URL);
};

export const extractPaystackParams = (url: string): PaystackCallbackParams | null => {
	if (!isPaystackCallback(url)) return null;

	const params = new URL(url).searchParams;
	const paramsObj: PaystackCallbackParams = {
		reference: params.get('reference') || '',
		trxref: params.get('trxref') || '',
		status: params.get('status') || '',
	};

	params.forEach((value, key) => {
		if (!(key in paramsObj)) {
			paramsObj[key] = value;
		}
	});

	return paramsObj;
};

export const handlePaystackNavigation = async (
	navState: WebViewNavigation,
	onSuccess: (params: PaystackCallbackParams) => Promise<void>,
	onFailure: (params: PaystackCallbackParams) => void
): Promise<void> => {
	const { url } = navState;
	logMessage('PAYSTACK_NAVIGATION', 'url', { url });

	const params = extractPaystackParams(url);
	if (!params) return;

	if (params.reference) {
		await onSuccess(params);
	} else {
		onFailure(params);
	}
};
