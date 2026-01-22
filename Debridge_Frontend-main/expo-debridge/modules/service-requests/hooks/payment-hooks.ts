import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { PaymentsAPI } from '../services/payments-api';
import { requestKeys } from './request-keys';

export const paymentKeys = {
	all: ['payments'] as const,
	list: (status?: 'pending' | 'success' | 'failed') => [...paymentKeys.all, 'list', status] as const,
	verify: (reference: string) => [...paymentKeys.all, 'verify', reference] as const,
} as const;

export const useProviderPayments = (status?: 'pending' | 'success' | 'failed') =>
	useQuery({
		queryKey: paymentKeys.list(status),
		queryFn: () => PaymentsAPI.getProviderPayments(status),
		staleTime: 1000 * 60 * 2,
	});

export const useInitPaymentMutation = () =>
	useMutation({
		mutationFn: (payload: { amount: number; email: string; callback_url?: string; metadata?: Record<string, any>; }) =>
			PaymentsAPI.initPayment(payload),
	});

export const useVerifyPaymentMutation = () => {

	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ reference, leadId }: { reference: string, leadId?: string }) => PaymentsAPI.verifyPayment(reference),
		onSuccess: (_, { leadId }) => {
			queryClient.invalidateQueries({
				queryKey: requestKeys.lists()
			});
			queryClient.invalidateQueries({
				queryKey: (!leadId ? requestKeys.requestParticipants() : requestKeys.requestParticipantsForLead(leadId))
			})
			//queryKey: reference ? paymentKeys.verify(reference) : paymentKeys.verify(''),
			//queryFn: () => reference ? PaymentsAPI.verifyPayment(reference) : null,
			//staleTime: 1000 * 60,
		}
	}
	);
}




