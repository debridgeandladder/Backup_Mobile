import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { userQueryKeys } from '@/constants/userQueryKeys';
import { User, UserRole } from '@/types';
import { userService } from '@/services/userService';
import { adminService } from '@/services';
import { useAuthStore } from '@/store/authStore';

const mapApiUserToUser = (apiUser: User) => ({
  id: apiUser.id,
  name: apiUser.full_name,
  email: apiUser.email,
  role: apiUser.role as UserRole,
  status: apiUser.is_active ? 'active' : 'inactive',
  lastLogin: apiUser.lastloginat ? new Date(apiUser.lastloginat) : null,
  kycStatus: 'N/A',
  createdAt: new Date(apiUser.created_at),
  avatar: apiUser.profile_image_url || undefined,
  phone_number: apiUser.phone_number,
  phoneverified: apiUser.phoneverified,
  emailverified: apiUser.emailverified,
  updated_at: apiUser.updated_at,
  googleid: apiUser.googleid,
  facebookid: apiUser.facebookid,
});

/*
export const useAllServiceUsers = (params?: { page?: number; limit?: number }) => {
  return useQuery({
    queryKey: ['all-service-users', params],
    queryFn: () => userService.listUsers({ ...params, role: 'service_user' }),
  });
};*/

export const useCreateUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: userService.createServiceProvider,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userQueryKeys.list() });
    },
  });
};

export const useDeactivateUser = () => {
  const queryClient = useQueryClient();
  const user = useAuthStore(s => s.user);

  return useMutation({
    mutationFn: (id: string) => userService.deactivateUser(id, user?.id || ''),
    onSuccess: (_, deactivatedUserId) => {
      queryClient.invalidateQueries({ queryKey: userQueryKeys.list() });
      if (deactivatedUserId) {
        queryClient.invalidateQueries({
          queryKey: userQueryKeys.detail(deactivatedUserId)
        });
      }
    },
  });
};


export const useActivateUser = () => {
  const queryClient = useQueryClient();
  const user = useAuthStore(s => s.user);

  return useMutation({
    mutationFn: (id: string) => userService.activateUser(id, user?.id || ''),
    onSuccess: (_, activatedUserId) => {
      queryClient.invalidateQueries({ queryKey: userQueryKeys.list() });
      if (activatedUserId) {
        queryClient.invalidateQueries({
          queryKey: userQueryKeys.detail(activatedUserId)
        });
      }
    },
  });
};

export const usePromoteUserToAdmin = () => {
  const queryClient = useQueryClient();
  const user = useAuthStore(s => s.user);
  return useMutation({
    mutationFn: (userId: string) => adminService.promoteUserToAdmin({ userId, adminId: user?.id || '' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userQueryKeys.list() });
    },
  });
};



type GetUsersParams = Parameters<typeof adminService.getUsers>[0];
export const useUsers = (filters: GetUsersParams) => {
  const query = useQuery({
    queryKey: userQueryKeys.list(filters),
    queryFn: async () => {
      const response = await adminService.getUsers(filters);
      const users = response.data.users.map(mapApiUserToUser);
      const pagination = response.data.pagination;
      return { users, pagination };
    },
  });

  return {
    ...query,
    users: query.data?.users || [],
    pagination: query.data?.pagination,
  };
};

type GetAllProvidersParams = Parameters<typeof adminService.getAllProviders>[0];
export const useAllProviders = (filters: GetAllProvidersParams) => {
  const query = useQuery({
    queryKey: userQueryKeys.allProviders(filters),
    queryFn: async () => {
      const response = await adminService.getAllProviders(filters);
      const providers = response.data.providers;
      const pagination = response.data.pagination;
      return { providers, pagination };
    },
  });

  return {
    ...query,
    providers: query.data?.providers || [],
    pagination: query.data?.pagination,
  };
};

type GetAllServiceUsersParams = Parameters<typeof adminService.getAllServiceUsers>[0];
export const useAllServiceUsers = (filters: GetAllServiceUsersParams) => {
  const query = useQuery({
    queryKey: userQueryKeys.allServiceUsers(filters),
    queryFn: async () => {
      const response = await adminService.getAllServiceUsers(filters);
      const users = response.data.users;
      const pagination = response.data.pagination;
      return { users, pagination };
    },
  });

  return {
    ...query,
    users: query.data?.users || [],
    pagination: query.data?.pagination,
  };
};

type GetAllUsersCountParams = Parameters<typeof adminService.getUsers>[0];
export const useAllUsersCount = (filters?: GetAllUsersCountParams) => {
  const query = useQuery({
    queryKey: userQueryKeys.allUsersCount(filters),
    queryFn: async () => {
      const response = await adminService.getUsers(filters || { limit: 1 });
      const pagination = response.data.pagination;
      return { pagination };
    },
  });

  return {
    ...query,
    total: query.data?.pagination?.total || 0,
  };
};

export const useUserById = (userId: string | undefined) => {
  const query = useQuery({
    queryKey: userQueryKeys.detail(userId!),
    queryFn: async () => {
      const response = await userService.getUserById(userId!);
      return mapApiUserToUser(response.data);
    },
    enabled: !!userId,
  });

  return {
    ...query,
    user: query.data,
  };
};
















