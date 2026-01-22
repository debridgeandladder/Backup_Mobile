import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { PAGES } from '@/consts/pages';
import { useUserStore } from '@/store/user-store';
import { useProviderServiceTags } from '@/modules/profile/hooks/useServiceTags';
import { usePublicProviderQuery } from '@/modules/profile/hooks/usePublicProvider';

export const useProviderProfileCheck = () => {

  const router = useRouter();
  const profile = useUserStore((s) => s.profile);
  const profileLoading = useUserStore((s) => s.isProfileLoading);
  const { data: sTag, isPending: isPending } = useProviderServiceTags(profile?.id || "");
  const { data: publicSPprofile, isPending: isPendingPublicSPprofile } = usePublicProviderQuery(profile?.id || "");

  const serviceTag = sTag?.at(0);

  const isLoading = profileLoading || isPending;

  const hasBio = publicSPprofile?.bio && publicSPprofile.bio.trim() !== '';
  const hasServiceTag = Boolean(serviceTag)
  const incompleteProfile = !hasBio || !hasServiceTag

  useEffect(() => {
    if (!(sTag && publicSPprofile && !isPendingPublicSPprofile && !isLoading)) return;

    if (incompleteProfile) {
      //OFFSET TIMER TO PREVENT REDIRECT LOOP 
      const t = setTimeout(() => {
        router.replace(PAGES.PROVIDER_SETUP);
      }, 200);
      return () => clearTimeout(t);
    }
  }, [isLoading, publicSPprofile?.user_id, isPendingPublicSPprofile, serviceTag?.id]);

  return { isLoading: isLoading || isPendingPublicSPprofile, incompleteProfile };
};

