import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ProfileApiService } from "../services/profile-api";
import { useUserStore } from "@/store/user-store";

export const useUpdateServiceProvider = () => {
  const queryClient = useQueryClient();
  const profile = useUserStore((s) => s.profile);
  const setProfile = useUserStore((s) => s.setUserProfile);
  return useMutation({
    mutationFn: ProfileApiService.updateServiceProvider,
    onSuccess: async (data) => {
      const spcombinedUserProfile = { ...data, ...data.user, user: null }
      setProfile({ ...profile, ...spcombinedUserProfile })
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
};
