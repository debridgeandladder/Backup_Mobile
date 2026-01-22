import { ENDPOINTS } from '@/consts/endpoints';
import api from '@/libs/axios';
import { logMessage } from '@/libs/logger';

export interface ProviderPayment {
    id: string;
    reservation_id: string;
    provider_id: string;
    amount: number;
    paystack_ref: string;
    status: 'pending' | 'success' | 'failed';
    created_at: string;
    paid_at: string;
}

export interface ProviderPaymentsResponse {
    status: string;
    data: ProviderPayment[];
}


export interface VerifyPaymentResponse {
    status: boolean;
    message: string;
    data: {
        id: number;
        reference: string;
        amount: number;
        status: 'pending' | 'success' | 'failed';
        paid_at: string;
    };
}


export const PaymentsAPI = {
    getProviderPayments: async (status?: 'pending' | 'success' | 'failed') => {
        logMessage('PaymentsAPI', 'getProviderPayments:GET', { endpoint: ENDPOINTS.getProviderPayments, status });
        const response = await api.get<ProviderPaymentsResponse>(ENDPOINTS.getProviderPayments, { params: { status } });
        logMessage('PaymentsAPI', 'getProviderPayments:RESPONSE', response.data);
        return response.data;
    },

    initPayment: async (payload: { amount: number; email: string; callback_url?: string; metadata?: Record<string, any>; }) => {
        logMessage('PaymentsAPI', 'initPayment:POST', { endpoint: ENDPOINTS.initPayment, payload });
        const response = await api.post(ENDPOINTS.initPayment, payload);
        logMessage('PaymentsAPI', 'initPayment:RESPONSE', response.data);
        return response.data;
    },

    verifyPayment: async (reference: string) => {
        logMessage('PaymentsAPI', 'verifyPayment:GET', { endpoint: ENDPOINTS.verifyPayment(reference), reference });
        const response = await api.post<VerifyPaymentResponse>(ENDPOINTS.verifyPayment(reference));
        logMessage('PaymentsAPI', 'verifyPayment:RESPONSE', response.data);
        return response.data;
    },
};


