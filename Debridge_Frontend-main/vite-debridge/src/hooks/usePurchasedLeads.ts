import { useQuery } from '@tanstack/react-query';
import { leadService } from '@/services/leadService';

interface UsePurchasedLeadsParams {
  limit?: number;
  offset?: number;
  id: string;
}

export const usePurchasedLeads = (params: UsePurchasedLeadsParams) => {
  return useQuery({
    queryKey: ['purchased-leads', params],
    queryFn: () => leadService.getLeadByPurchases(params.id),
    enabled: !!params.id,
  });
};