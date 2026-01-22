
import { logMessage } from '@/libs';
import tw from '@/libs/twrnc';
import React, { useEffect, useRef, useState } from 'react';
import { Modal, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import BgGradient from './bg-gradient';
import Button from './button';
import { Ionicons } from '@expo/vector-icons';



export interface PaystackCallbackParams {
	reference: string;
	trxref: string;
	status: 'success' | 'failed' | 'abandoned' | string;
	[key: string]: string; // in case Paystack adds extra fields
	
}

const paymentCallback = 'https://example.com/payment/callback';
export default function PaystackScreen({ paymentUrl = '', onComplete }) {
	const webviewRef = useRef<WebView>(null);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		setLoading(!!paymentUrl)
	}, [paymentUrl])

	const handleWebViewNavigationStateChange = (navState: any) => {
		const { url } = navState;
		// Check redirect or callback URL
		if (url.includes(paymentCallback)) {
			const params = new URL(url).searchParams

			const paramsObj = {} as PaystackCallbackParams;
			params.forEach((value, key) => {
				paramsObj[key] = value;
			});

			onComplete?.({
				...paramsObj,
				success: !!paramsObj.reference,
				status: !!paramsObj.reference ? 'success' : ''
			});
		}
		logMessage('PAYSTACK LOG MSSAG', 'url', { url })
	}



	return (
		<Modal
			visible={!!paymentUrl}
			animationType='slide'
		//transparent={true}
		>
			<BgGradient />
			<View style={tw`flex-1`}>
				<SafeAreaView style={tw`flex-1 container`} edges={{
					top: loading ? 'off' : 'maximum',
					bottom: loading ? 'off' : 'maximum',
				}}>
					<TouchableOpacity
						style={tw`centered mx-auto rounded-full my-4 w-10 h-10 border-sub-paragraph-light border`}
						onPress={() => onComplete?.({ status: 'abandoned' })} >
						<Ionicons color={tw.color('sub-paragraph-light')} name='close' size={20} />
					</TouchableOpacity>
					<WebView
						style={tw`rounded-3xl shadow-xl `}
						ref={webviewRef}
						source={{ uri: paymentUrl }}
						setDisplayZoomControls={false}
						setBuiltInZoomControls={false}
						onLoadEnd={() => setLoading(false)}
						onNavigationStateChange={handleWebViewNavigationStateChange}
					/>
				</SafeAreaView>
			</View>
		</Modal>
	);
}



