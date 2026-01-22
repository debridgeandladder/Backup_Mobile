import { UserRole } from '@/modules/auth/types';
import { useSetProviderTags } from '@/modules/profile/hooks/useServiceTags';
import { useLoadingOverlayStore, useUserStore } from '@/store';
import { getPendingTags, removePendingTags } from '@/utils/asyncStorage';
import { useEffect } from 'react';

export const useProcessPendingTags = (userId?: string,) => {
  const setTagsMutation = useSetProviderTags();
  const userRole = useUserStore((s) => s.profile?.role);
  const { show: showLoading, hide: hideLoading } = useLoadingOverlayStore();

  useEffect(() => {
    if (!userId || userRole !== UserRole.SERVICE_PROVIDER) return;
    const processPendingTags = async () => {
      const pendingTags = await getPendingTags(userId);
      if (!pendingTags?.tagIds?.length) return;

      showLoading('Updating your service categories...');
      try {
        await setTagsMutation.mutateAsync(pendingTags.tagIds);
        // Remove from storage after successful update
        await removePendingTags(userId);
      } catch (error) {
        console.error('Error processing pending tags:', error);
      } finally {
        hideLoading();
      }
    };

    processPendingTags();
  }, [userId, userRole]);
};
