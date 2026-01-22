import { ENDPOINTS } from '@/consts/endpoints';
import api from '@/libs/axios';
import { logMessage } from '@/libs/logger';
import { CreateRequestData, Lead, LeadFilters, LeadPurchaseData, PaginationFilters, ReserveLeadData } from '../types';

export const RequestsAPI = {
  // Create new lead (service user)
  createRequest: async (requestData: CreateRequestData): Promise<Lead> => {
    logMessage('RequestsAPI', 'createLead:POST', { endpoint: ENDPOINTS.createLead, data: requestData });
    if (!requestData.location.latitude || !requestData.location.longitude) {
      throw new Error('Location is required');
    }
    const response = await api.post(ENDPOINTS.createLead, requestData);
    logMessage('RequestsAPI', 'createLead:RESPONSE', response.data);
    return response.data;
  },

  // Get my leads (service user)
  getRequests: async (filters?: PaginationFilters): Promise<Lead[]> => {
    logMessage('RequestsAPI', 'getMyLeads:GET', { endpoint: ENDPOINTS.getMyLeads, filters });
    const response = await api.get(ENDPOINTS.getMyLeads, { params: filters });
    logMessage('RequestsAPI', 'getMyLeads:RESPONSE', response.data);
    return response.data;
  },

  // Get lead details by ID
  getRequest: async (requestId: string): Promise<Lead> => {
    logMessage('RequestsAPI', 'getLeadDetails:GET', { endpoint: ENDPOINTS.getLeadDetails(requestId), requestId });
    const response = await api.get(ENDPOINTS.getLeadDetails(requestId));
    logMessage('RequestsAPI', 'getLeadDetails:RESPONSE', response.data);
    return response.data.data;
  },

  // Claim is not supported by current API list -> removed

  // Get user's requests
  getUserRequests: async (): Promise<Lead[]> => {
    logMessage('RequestsAPI', 'getUserRequests:GET', { endpoint: ENDPOINTS.getMyLeads });
    const response = await api.get(ENDPOINTS.getMyLeads);
    logMessage('RequestsAPI', 'getUserRequests:RESPONSE', response.data);
    return response.data;
  },

  // Get nearby requests
  getNearbyRequests: async (
    coordinates: { latitude: number; longitude: number },
    serviceTagId: string,
    radius?: number,
  ): Promise<Lead[]> => {
    logMessage('RequestsAPI', 'getNearbyRequests:GET', { endpoint: ENDPOINTS.searchNearbyLeads, coordinates, radius, serviceTagId });
    const response = await api.get(ENDPOINTS.searchNearbyLeads, {
      params: { ...coordinates, radiusKm: radius || 10 }
    });
    logMessage('RequestsAPI', 'getNearbyRequests:RESPONSE', response.data?.data);
    return response.data?.data;
  },

  // Get available leads (for service providers)
  getAvailableLeads: async (filters?: LeadFilters): Promise<Lead[]> => {
    logMessage('RequestsAPI', 'getAvailableLeads:GET', { endpoint: ENDPOINTS.getAvailableLeads, filters });
    const response = await api.get(ENDPOINTS.getAvailableLeads, { params: filters });
    logMessage('RequestsAPI', 'getAvailableLeads:RESPONSE', response.data);
    return response.data?.data;
  },

  // Get purchased leads
  getPurchasedLeads: async (filters?: PaginationFilters): Promise<Lead[]> => {
    //console.log('RequestsAPI', 'getPurchasedLeads:GET', { endpoint: ENDPOINTS.getPurchasedLeads, filters });
    const response = await api.get(ENDPOINTS.getPurchasedLeads, { params: filters });
    //console.log('RequestsAPI', 'getPurchasedLeads:RESPONSE', response.data?.data);
    return response.data?.data;
  },

  // Purchase a lead
  purchaseLead: async (data: ReserveLeadData): Promise<Lead> => {
    logMessage('RequestsAPI', 'purchaseLead:POST', { endpoint: ENDPOINTS.purchaseLead(data.lead_id), });
    const response = await api.post(ENDPOINTS.purchaseLead(data.lead_id), data);
    logMessage('RequestsAPI', 'purchaseLead:RESPONSE', response.data);
    return response.data;
  },

  // Award a lead to a provider
  awardLead: async (leadId: string, providerId: string): Promise<void> => {
    logMessage('RequestsAPI', 'awardLead:POST', { endpoint: ENDPOINTS.awardLead, leadId, providerId });
    await api.post(ENDPOINTS.awardLead, { lead_id: leadId, provider_id: providerId });
    logMessage('RequestsAPI', 'awardLead:SUCCESS', { leadId, providerId });
  },

  // Close a lead
  closeLead: async (leadId: string, reason?: string): Promise<void> => {
    logMessage('RequestsAPI', 'closeLead:POST',);
    if (!leadId) throw new Error("closeLead: Lead ID is undefined " + leadId)
    await api.post(ENDPOINTS.closeLead(leadId), { lead_id: leadId, closure_note: reason });
    logMessage('RequestsAPI', 'closeLead:SUCCESS', { leadId, reason });
  },

  // Opt out of a lead
  optOutLead: async (leadId: string, provider_id?: string): Promise<void> => {
    logMessage('RequestsAPI', 'optOutLead:POST', { endpoint: ENDPOINTS.optOutLead(leadId), leadId, provider_id });
    await api.post(ENDPOINTS.optOutLead(leadId), { provider_id });
    logMessage('RequestsAPI', 'optOutLead:SUCCESS', { leadId, provider_id });
  },

  // Reserve a lead
  reserveLead: async (data: ReserveLeadData): Promise<void> => {
    logMessage('RequestsAPI', 'reserveLead:POST', { endpoint: ENDPOINTS.reserveLead, data });
    await api.post(ENDPOINTS.reserveLead(data.lead_id), data);
    logMessage('RequestsAPI', 'reserveLead:SUCCESS', data);
  },

  // Get lead by purchases
  getLeadByPurchases: async (leadId: string): Promise<LeadPurchaseData> => {
    logMessage('RequestsAPI', 'getLeadByPurchases:GET', { endpoint: ENDPOINTS.getLeadByPurchases(leadId), leadId });
    const response = await api.get(ENDPOINTS.getLeadByPurchases(leadId));
    logMessage('RequestsAPI', 'getLeadByPurchases:RESPONSE', response.data.data);
    return response.data.data;
  },

  // Get old leads (provider's old purchased leads)
  getOldLeads: async (): Promise<Lead[]> => {
    logMessage('RequestsAPI', 'getOldLeads:GET', { endpoint: ENDPOINTS.getOldLeads });
    const response = await api.get(ENDPOINTS.getOldLeads);
    logMessage('RequestsAPI', 'getOldLeads:RESPONSE', response.data?.data);
    return response.data?.data;
  },

  // Get awarded ongoing leads (provider's awarded ongoing leads)
  getAwardedOngoingLeads: async (): Promise<Lead[]> => {
    logMessage('RequestsAPI', 'getAwardedOngoingLeads:GET', { endpoint: ENDPOINTS.getAwardedOngoingLeads });
    const response = await api.get(ENDPOINTS.getAwardedOngoingLeads);
    logMessage('RequestsAPI', 'getAwardedOngoingLeads:RESPONSE', response.data?.data);
    return response.data?.data;
  },

  // Payments moved to PaymentsAPI
};
