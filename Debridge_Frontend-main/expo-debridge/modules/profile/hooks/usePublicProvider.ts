import { useQuery } from "@tanstack/react-query";
import { PROFILE_QUERY_KEYS } from "../constants/profile-query-keys";
import { ProfileApiService } from "../services/profile-api";

// Query to fetch public provider by ID
export const usePublicProviderQuery = (id: string) => {
    return useQuery({
        queryKey: PROFILE_QUERY_KEYS.publicProvider(id),
        
        queryFn: () => ProfileApiService.getPublicProvider(id),
        enabled: !!id,
    });
};
