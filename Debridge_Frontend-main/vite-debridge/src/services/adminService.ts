import apiClient from './api';
import { endpoints } from './endpoints';
import {
  PaginatedResponse,
  PaginationParams, ServiceProvider, User, UserRole, LeadStatus, AuditLogsResponse } from '@/types';
import { objectToQueryString } from '@/lib/utils';

export const adminService = {
  promoteUserToAdmin: (data: {
    userId: string,
    adminId: string;// the admin performing the action
  }) => apiClient.post(endpoints.admin.promoteUserToAdmin, data).then((res) => res.data),
  getAllProviders: (params: Partial<{
    search: string;
    searchQuery: string;
  }> & PaginationParams) => {
    return apiClient.get<PaginatedResponse<ServiceProvider, "providers">>(endpoints.admin.getAllProviders + '?' + objectToQueryString(params)).then((res) => res.data)
  },
  getAllServiceUsers: (params: Partial<{
    search: string;
    searchQuery: string;
  }> & PaginationParams) => {
    return apiClient.get<PaginatedResponse<User, "users">>(endpoints.admin.getAllServiceUsers + '?' + objectToQueryString(params)).then((res) => res.data)
  },
  //SERVICE TAGS
  createServiceTag: (data: {
    name: string;
    description: string,
  }) => apiClient.post(endpoints.admin.createServiceTag, data).then((res) => res.data),

  updateServiceTag: (tagId: string, data: {
    name: string;
    description: string,
  }) => apiClient.put(endpoints.admin.updateServiceTag(tagId), data).then((res) => res.data),

  deleteServiceTag: (tagId: string) => apiClient.delete(endpoints.admin.deleteServiceTag(tagId)).then((res) => res.data),

  filterLeadsByTag: (params?: any) => apiClient.get(endpoints.admin.filterLeadsByTag, { params }).then((res) => res.data),
  filterLeadsByStatus: (params: { status: LeadStatus; page?: number; limit?: number }) => apiClient.get<PaginatedResponse<Record<string, unknown>, "leads">>(endpoints.admin.filterLeadsByStatus + '?' + objectToQueryString(params)).then((res) => res.data),
  searchLead: (data: any) => apiClient.put(endpoints.admin.searchLead, data).then((res) => res.data),
  getAllLeads: (params: Partial<{
    searchQuery: string;
    status: string;
    service_tag_id: string;
  }> & PaginationParams) => {
    return apiClient.get<PaginatedResponse<Record<string, unknown>, "leads">>(endpoints.admin.getAllLeads + '?' + objectToQueryString(params)).then((res) => res.data)
  },
  getLeadDetail: (leadId: string) => apiClient.get(endpoints.admin.getLeadDetail(leadId)).then((res) => res.data),
  removeLead: (leadId: string, adminId: string) => apiClient.delete(endpoints.admin.removeLead(leadId, adminId)).then((res) => res.data),
  deactivateUser: (userId: string) => apiClient.patch(endpoints.admin.deactivateUser(userId)).then((res) => res.data),

  getUsers: (params?: Partial<{
    role: UserRole,
    emailVerified: boolean,
    phoneVerified: boolean,
    isActive: boolean,
    search: string,
    searchQuery: string,
  }> & PaginationParams) => {
    const url = `${endpoints.admin.getUsers}?${objectToQueryString(params!)}`;
    return apiClient.get<PaginatedResponse<User, "users">>(url).then((res) => res.data);
  },
  getAuditLogs: (userId: string, page: number = 1, limit: number = 50) => {
    const params = { userId, page: page.toString(), limit: limit.toString() };
    return apiClient.get<AuditLogsResponse>(endpoints.admin.getAuditLogs, { params }).then((res) => res.data);
  },
  getPayments: () => apiClient.get(endpoints.admin.payments).then((res) => res.data),
  getWebhookLogs: () => apiClient.get(endpoints.admin.webhookLogs).then((res) => res.data),
  retryWebhook: (id: string) => apiClient.post(endpoints.admin.retryWebhook(id)).then((res) => res.data),
};
