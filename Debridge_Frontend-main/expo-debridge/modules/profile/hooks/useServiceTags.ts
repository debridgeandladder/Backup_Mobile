import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SERVICE_TAG_QUERY_KEYS } from "../constants/service-tag-query-keys";
import { ServiceTagsApi } from "../services/service-tags-api";

// Query to fetch all service tags
export const useAllServiceTags = (enabled = true as boolean) => {
    return useQuery({
        queryKey: SERVICE_TAG_QUERY_KEYS.all,
        queryFn: ServiceTagsApi.getAllTags,
        enabled
    });
};

// Query to search service tags by query string
export const useSearchServiceTags = (query: string) => {
    return useQuery({
        queryKey: SERVICE_TAG_QUERY_KEYS.search(query),
        queryFn: () => ServiceTagsApi.searchTags(query),
        enabled: Boolean(query),
    });
};

// Query to fetch a service tag by ID
export const useServiceTagById = (id: string) => {
    return useQuery({
        queryKey: SERVICE_TAG_QUERY_KEYS.byId(id),
        queryFn: () => ServiceTagsApi.getTagById(id),
        enabled: Boolean(id),

    });
};

// Provider Service Tags Hooks

// Query to fetch provider's service tags
export const useProviderServiceTags = (provider_id?: string) => {
    return useQuery({
        queryKey: [...SERVICE_TAG_QUERY_KEYS.providerTags, provider_id],
        queryFn: () => ServiceTagsApi.getProviderTags(provider_id),
        enabled: Boolean(provider_id),
    });
};

// Mutation to set provider service tags (replaces all existing tags)
export const useSetProviderTags = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: SERVICE_TAG_QUERY_KEYS.providerTagsSet,
        mutationFn: (tagIds: string[]) => ServiceTagsApi.setProviderTags(tagIds),
        onSuccess: () => {
            // Invalidate and refetch provider tags
            queryClient.invalidateQueries({ queryKey: SERVICE_TAG_QUERY_KEYS.providerTags });
        },
    });
};

// Mutation to add provider service tags
export const useAddProviderTags = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: SERVICE_TAG_QUERY_KEYS.providerTagsAdd,
        mutationFn: (tagIds: string[]) => ServiceTagsApi.addProviderTags(tagIds),
        onSuccess: () => {
            // Invalidate and refetch provider tags
            queryClient.invalidateQueries({ queryKey: SERVICE_TAG_QUERY_KEYS.providerTags });
        },
    });
};

// Mutation to remove provider service tags
export const useRemoveProviderTags = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: SERVICE_TAG_QUERY_KEYS.providerTagsRemove,
        mutationFn: (tagIds: string[]) => ServiceTagsApi.removeProviderTags(tagIds),
        onSuccess: () => {
            // Invalidate and refetch provider tags
            queryClient.invalidateQueries({ queryKey: SERVICE_TAG_QUERY_KEYS.providerTags });
        },
    });
};
