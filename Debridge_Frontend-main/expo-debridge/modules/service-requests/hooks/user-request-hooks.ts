import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { RequestsAPI } from '../services';
import { PaginationFilters } from '../types';
import { requestKeys } from './request-keys';

// Get lead by ID
export const useGetLeadById = (leadId?: string, options?: { enabled?: boolean }) => {
    const { enabled = !!leadId } = options || {};
    return useQuery({
        queryKey: requestKeys.detail(leadId!),
        queryFn: () => RequestsAPI.getRequest(leadId!),
        enabled,
        staleTime: 1000 * 60 * 2,
    });
};

// My requests (service user)
export const useRequests = (filters?: PaginationFilters) => {
    return useQuery({
        queryKey: requestKeys.list(filters || {} as any),
        queryFn: () => RequestsAPI.getRequests(filters),
        staleTime: 1000 * 60 * 2,
    });
};



// Create request
export const useCreateRequestMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: RequestsAPI.createRequest,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: requestKeys.lists() });
            queryClient.invalidateQueries({ queryKey: requestKeys.details() });
        },
    });
};

// Update/Delete removed (not in current API contract)

// My requests (shortcut with no filters)
export const useUserRequests = () => {
    return useQuery({
        queryKey: requestKeys.myRequests(),
        queryFn: RequestsAPI.getUserRequests,
        staleTime: 1000 * 60 * 5,
    });
};

