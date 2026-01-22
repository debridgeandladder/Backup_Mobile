import apiClient from './api';
import endpoints from './endpoints';

export const leadService = {
  createLead(data: any) {
    return apiClient.post(endpoints.leads.createLead, data).then((res) => res.data);
  },
  getLeadByPurchases(leadId: string) {
    return apiClient.get(endpoints.leads.getLeadByPurchases(leadId)).then((res) => res.data);
  },
  getAvailableLeads() {
    return apiClient.get(endpoints.leads.available).then((res) => res.data);
  },
}; 