import apiClient from './api';
import endpoints from './endpoints';

export const userService = {
  updateServiceUser(data: unknown) {
    return apiClient.put(endpoints.serviceUser.updateUser, data).then((res) => res.data);
  },
  createServiceProvider(data: unknown) {
    return apiClient.post(endpoints.serviceProvider.createServiceProvider, data).then((res) => res.data);
  },
  getServiceProviderPublic(id: string) {
    return apiClient.get(endpoints.serviceProvider.getServiceProviderPublic(id)).then((res) => res.data);
  },
  updateServiceProvider(data: unknown) {
    return apiClient.put(endpoints.serviceProvider.updateServiceProvider, data).then((res) => res.data);
  },
  deactivateUser(id: string, adminId: string) {
    return apiClient.patch(endpoints.users.deactivate(id), { adminId }).then((res) => res.data);
  },

  activateUser(id: string, adminId: string) {
    return apiClient.patch(endpoints.users.activate(id), { adminId }).then((res) => res.data);
  },
  getUserById(id: string) {
    return apiClient.get(endpoints.users.getUserById(id)).then((res) => res.data);
  },
}; 
