import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';

export type PaymentStatus = 'pending' | 'success' | 'failed';

export interface InitTxInput {
    amount: number; // amount in Kobo
    email: string;
    // reference: string;
    callback_url?: string;
    metadata?: Record<string, any>;
}

export interface PaystackInitTxData {
    access_code: string;
    authorization_url: string;
    reference: string;
}

export interface PaystackInitTxResponse {
    status: boolean;
    message: string;
    data: PaystackInitTxData;
}

export interface PaymentResponse {
    status: PaymentStatus;
    data?: PaystackInitTxResponse;
}

export const paystackRedirectURL = Linking.createURL('callback');

// Opens an in-app browser to process a Paystack URL and resolves on redirect
export async function openPaystackCheckout(authorizationUrl: string): Promise<PaymentResponse> {
    // Use a custom scheme to detect completion

    console.log(paystackRedirectURL)
    const result = await WebBrowser.openAuthSessionAsync(authorizationUrl, paystackRedirectURL,);

    if (result.type === 'success' && result.url) {
        // Inspect the returned url for success/failure if your backend encodes it
        const parsed = Linking.parse(result.url);
        const statusParam = (parsed.queryParams?.status as string | undefined)?.toLowerCase();
        if (statusParam === 'success') return { status: 'success' };
        if (statusParam === 'failed') return { status: 'failed' };
        return { status: 'pending' };
    }

    if (result.type === 'cancel') {
        return { status: 'failed' };
    }

    return { status: 'pending' };
}


