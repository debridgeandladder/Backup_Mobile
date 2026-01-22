import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { leadQueryKeys } from '@/constants/leadQueryKeys';
import { Lead, LeadFilters, User, ServiceTag } from '@/types';
import { adminService } from '@/services/adminService';
import { useAuthStore } from '@/store/authStore';
import { toast } from 'react-toastify';
import { extractAxiosError } from '@/lib/utils';

const mapApiLeadToLeadListItem = (apiLead: Record<string, unknown>): Lead => ({
  id: apiLead.id as string,
  title: apiLead.title as string,
  description: Array.isArray(apiLead.description) ? apiLead.description as string[] : [apiLead.description as string || ''],
  service_user: apiLead.service_user as User,
  service_user_id: apiLead.service_user_id as string,
  status: apiLead.status as Lead['status'],
  location: apiLead.location as Lead['location'],
  price: apiLead.price as string | null,
  tags: (apiLead.tags as ServiceTag[]) || [],
  created_at: apiLead.created_at as string,
  expires_at: apiLead.expires_at as string,
  awarded_provider_id: apiLead.awarded_provider_id as string | null,
  service_tag_id: apiLead.service_tag_id as string,
  lead_type: apiLead.lead_type as string,
  updated_at: apiLead.updated_at as string,
  awarded_provider: apiLead.awarded_provider as User | undefined,
  service_tag: apiLead.service_tag as ServiceTag | undefined,
  closure_note: apiLead.closure_note as string | undefined,
  awarded_at: apiLead.awarded_at as string | undefined,
  closed_at: apiLead.closed_at as string | undefined,
});

const mapApiLeadToLead = (apiLead: any): Lead => ({
  ...mapApiLeadToLeadListItem(apiLead),
  service_user: apiLead.service_user,
});

export const useLeads = (filters: LeadFilters) => {
  const query = useQuery({
    queryKey: leadQueryKeys.list(filters),
    queryFn: async () => {
      const response = await adminService.getAllLeads(filters);
      const leads = response.data.leads.map(mapApiLeadToLeadListItem);
      const pagination = response.data.pagination;
      return { leads, pagination };
    },
  });

  return {
    ...query,
    leads: query.data?.leads || [],
    pagination: query.data?.pagination,
  };
};

export const useLeadDetail = (leadId: string) => {
  const query = useQuery({
    queryKey: leadQueryKeys.detail(leadId),
    queryFn: async () => {
      const response = await adminService.getLeadDetail(leadId);
      return mapApiLeadToLead(response);
    },
    enabled: !!leadId,
  });

  return {
    ...query,
    lead: query.data,
  };
};

export const useDeleteLead = () => {
  const queryClient = useQueryClient();
  const user = useAuthStore(s => s.user);
  return useMutation({
    mutationFn: (leadId: string) => adminService.removeLead(leadId, user?.id || ''),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leadQueryKeys.list() });
      queryClient.invalidateQueries({ queryKey: leadQueryKeys.stats() });
      toast.success('Lead deleted successfully');
    },
    onError: (error) => {
      toast.error(extractAxiosError(error));
    },
  });
};

export const useLeadStats = () => {
  return useQuery({
    queryKey: leadQueryKeys.stats(),
    queryFn: async () => {
      // Fetch total leads
      const totalResponse = await adminService.getAllLeads({ limit: 1 });
      const total = totalResponse.data.pagination.total;

      // Fetch completed leads using filterLeadsByStatus
      const completedResponse = await adminService.filterLeadsByStatus({ status: 'completed', limit: 1 });
      const completed = completedResponse.data.pagination.total;

      // Fetch active leads using filterLeadsByStatus with 'pending' status
      const activeResponse = await adminService.filterLeadsByStatus({ status: 'pending', limit: 1 });
      const active = activeResponse.data.pagination.total;

      return { total, completed, active };
    },
  });
};
