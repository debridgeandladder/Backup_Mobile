import { log, logMessage } from '@/libs/logger';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { RequestsAPI } from '../services';
import { LeadsApiService } from '../services/leads-api';
import {
    CreateChatRoomAfterPurchaseRequest,
    CreateChatRoomAfterPurchaseResponse,
    Lead,
    LeadFilters,
    PaginationFilters,
    ReserveLeadData
} from '../types/request';
import { requestKeys } from './request-keys';
import { underDampedSpringCalculations } from 'react-native-reanimated/lib/typescript/animation/spring';

// Available leads (for providers)
export const useAvailableLeads = (filters?: LeadFilters) => {
    return useQuery({
        queryKey: [...requestKeys.lists(), 'available', filters],
        queryFn: () => RequestsAPI.getAvailableLeads(filters),
        staleTime: 1000,
        refetchInterval: 1000 * 5,
        enabled: Boolean(filters)
    });
};

// Purchased leads
export const usePurchasedLeads = (filters?: PaginationFilters & { id: string }) => {
    return useQuery({
        queryKey: [...requestKeys.lists(), 'purchased', filters],
        queryFn: () => RequestsAPI.getPurchasedLeads(filters),
        staleTime: 1000 * 5,
    });
};

// Nearby leads
export const useNearbyRequests = (
    coordinates: { latitude: number; longitude: number } | undefined,
    serviceTagId: string,
    radius?: number,
    enabled: boolean = true,
) => {
    return useQuery({
        queryKey: [...requestKeys.nearbyRequests(), coordinates, radius],
        queryFn: () => RequestsAPI.getNearbyRequests(coordinates as any, serviceTagId, radius),
        enabled: enabled && Boolean(coordinates?.latitude && coordinates?.longitude),
        staleTime: 1000,
        refetchInterval: 1000 * 5,
    });
};

// Purchase lead
export const usePurchaseLeadMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: ReserveLeadData) => RequestsAPI.purchaseLead({ ...data }),
        onSuccess: (data, variables, context) => {
            queryClient.invalidateQueries({ queryKey: requestKeys.lists() });
            queryClient.invalidateQueries({ queryKey: requestKeys.detail(data.id) });
            queryClient.invalidateQueries({ queryKey: requestKeys.requestParticipantsForLead(data.id) });
        }
    });
};

//d
export const useAwardLeadMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ leadId, providerId }: { leadId: string; providerId: string }) =>
            RequestsAPI.awardLead(leadId, providerId),
        onSuccess: (_, { leadId }) => {
            queryClient.invalidateQueries({ queryKey: requestKeys.detail(leadId) });
            queryClient.invalidateQueries({ queryKey: requestKeys.lists() });
            queryClient.invalidateQueries({ queryKey: requestKeys.activeUserLeads() });
            queryClient.invalidateQueries({ queryKey: requestKeys.activeProviderLeads() });
        },
    });
};

// Close lead
export const useCloseLeadMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ leadId, reason }: { leadId: string; reason?: string }) =>
            RequestsAPI.closeLead(leadId, reason),
        onSuccess: (_, { leadId }) => {
            queryClient.invalidateQueries({ queryKey: requestKeys.detail(leadId) });
            queryClient.invalidateQueries({ queryKey: requestKeys.activeUserLeads() });
            queryClient.invalidateQueries({ queryKey: requestKeys.lists() });
            queryClient.setQueryData(requestKeys.activeUserLeads(), undefined);
        },
    });
};

// Opt out
export const useOptOutLeadMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ leadId, provider_id }: { leadId: string; provider_id: string }) =>
            RequestsAPI.optOutLead(provider_id),
        onSuccess: (_, { leadId }) => {
            queryClient.invalidateQueries({ queryKey: requestKeys.requestParticipantsForLead(leadId) })
        },
    });
};

// Reserve
export const useReserveLeadMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: RequestsAPI.reserveLead,
        onSuccess: (_, { lead_id }) => {
            queryClient.invalidateQueries({ queryKey: requestKeys.detail(lead_id) });
            queryClient.invalidateQueries({ queryKey: [...requestKeys.lists(), 'available'] });
        },
    });
};

// Cancel reservation
export const useCancelReservationMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ lead_id }: { lead_id: string }) => LeadsApiService.cancelReservation(lead_id),
        onSuccess: (_, { lead_id }) => {
            queryClient.invalidateQueries({ queryKey: requestKeys.detail(lead_id) });
            queryClient.invalidateQueries({ queryKey: [...requestKeys.lists(), 'available'] });
        },
    });
};


// Single lead detail
export const useLead = (id: string | undefined, enabled: boolean = true) => {
    return useQuery<Lead | null>({
        queryKey: requestKeys.detail(id!),
        queryFn: async () => {
            return RequestsAPI.getRequest(id!);
        },
        enabled: enabled && Boolean(id),
        staleTime: 1000 * 60 * 2,
    });
};

// Get lead Participants
export const useGetLeadByPurchases = (leadId: string) => {
    return useQuery({
        queryKey: [...requestKeys.detail(leadId), 'purchases'],
        queryFn: () => RequestsAPI.getLeadByPurchases(leadId),
        enabled: Boolean(leadId),
        staleTime: 1000,
        refetchInterval: 1000 * 5,
        refetchOnWindowFocus: true,
    });
};

/**
 * Hook to get active leads for the current authenticated provider
 */
export const useActiveProviderLeads = () => {
    return useQuery({
        queryKey: requestKeys.activeProviderLeads(),
        queryFn: () => LeadsApiService.getActiveProviderLeads(),
        //staleTime: 1000 * 60 * 1, // 1 minute
    });
};

/**
 * Hook to create a chat room after a successful lead purchase
 */
export const useCreateChatRoomAfterPurchase = () => {
    const queryClient = useQueryClient();

    return useMutation<CreateChatRoomAfterPurchaseResponse, Error, CreateChatRoomAfterPurchaseRequest>({
        mutationFn: (data) => LeadsApiService.createChatRoomAfterPurchase(data),
        onSuccess: (data, variables) => {
            // Invalidate relevant queries after successful chat room creation
            queryClient.invalidateQueries({
                queryKey: [...requestKeys.detail(variables.lead_id), 'chat']
            });
            log('useCreateChatRoomAfterPurchase:SUCCESS', { leadId: variables.lead_id, roomId: data.room_id });
        },
    });
};

/**
 * Hook to get active leads for the current authenticated user
 */
export const useActiveUserLeads = () => {
    return useQuery({
        queryKey: requestKeys.activeUserLeads(),
        queryFn: () => LeadsApiService.getActiveUserLeads(),
        staleTime: 1000 * 60 * 1, // 1 minute
    });
};

/**
 * Hook to get old leads (provider's old purchased leads)
 */
export const useOldLeads = () => {
    return useQuery({
        queryKey: requestKeys.oldLeads(),
        queryFn: () => RequestsAPI.getOldLeads(),
        staleTime: 1000 * 5,
        //retry: 3,
        refetchInterval: 1000 * 4,
    });
};

/**
 * Hook to get awarded ongoing leads (provider's awarded ongoing leads)
 */
export const useAwardedOngoingLeads = () => {
    return useQuery({
        queryKey: requestKeys.awardedOngoingLeads(),
        queryFn: () => RequestsAPI.getAwardedOngoingLeads(),
        staleTime: 1000 * 5,
        //retry: 3,
        refetchInterval: 1000 * 4,
    });
};
