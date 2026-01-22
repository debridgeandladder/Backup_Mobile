import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { serviceTagsService } from '@/services/serviceTagsService';
import { adminService } from '@/services/adminService';

export const useServiceTags = () =>
  useQuery({
    queryKey: ['serviceTags', 'list'],
    queryFn: async () => {
      const response = await serviceTagsService.listTags();
      return response;
    },
  });

export const useCreateServiceTag = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: serviceTagsService.createTag,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['serviceTags'] });
    },
  });
};

export const useUpdateServiceTag = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...updates }: { id: string; name: string; description: string }) =>
      adminService.updateServiceTag(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['serviceTags'] });
    },
  });
};

export const useDeleteServiceTag = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: adminService.deleteServiceTag,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['serviceTags'] });
    },
  });
};








