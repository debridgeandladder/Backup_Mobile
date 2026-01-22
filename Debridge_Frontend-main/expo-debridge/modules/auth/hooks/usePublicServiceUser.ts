import { useQuery } from '@tanstack/react-query';
import { authKeys } from '../constants/auth-query-keys';
import { ProfileService } from '../services/profile-service';
import { ProfileApiService } from '@/modules/profile/services/profile-api';

export const usePublicServiceUser = (id: string | undefined, enabled: boolean = true) => {
    return useQuery({
        queryKey: id ? [...authKeys.all, 'publicServiceUser', id] : [...authKeys.all, 'publicServiceUser'],
        queryFn: async () => {
            if (!id) return null;
            //ALL USERS ARE NOW SERVICE PROVIDERS
            return ProfileService.getProfile(id);
        },
        enabled: enabled && Boolean(id),
        staleTime: 1000 * 60 * 2,
    });
};


