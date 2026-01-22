import { ENDPOINTS } from "@/consts/endpoints";
import api from "@/libs/axios";
import { log } from "@/libs/logger";
import { extractAxiosError } from "@/utils/extractAxiosError";
import {
  ActiveProviderLeadsResponse,
  ActiveUserLeadsResponse,
  CreateChatRoomAfterPurchaseRequest,
  CreateChatRoomAfterPurchaseResponse,
  Lead,
} from "../types/request";

export const LeadsApiService = {
  /**
   * Create a chat room after a successful lead purchase
   * @param data The request data containing lead_id, provider_id, and service_user_id
   * @returns The created chat room details
   */
  createChatRoomAfterPurchase: async (
    data: CreateChatRoomAfterPurchaseRequest
  ): Promise<CreateChatRoomAfterPurchaseResponse> => {
    log("createChatRoomAfterPurchase:START", { leadId: data.lead_id });
    try {
      const response = await api.post<CreateChatRoomAfterPurchaseResponse>(
        ENDPOINTS.createChatRoomAfterPurchase,
        data
      );
      log("createChatRoomAfterPurchase:SUCCESS", response.data);
      return response.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("createChatRoomAfterPurchase:ERROR", errMsg);
      throw new Error(errMsg || "Failed to create chat room after purchase");
    }
  },

  /**
   * Get active leads for the current authenticated user
   * @returns List of active leads created by the user
   */
  getActiveUserLeads: async (): Promise<Lead[]> => {
    log("getActiveUserLeads:START");
    try {
      const response = await api.get<ActiveUserLeadsResponse>(
        ENDPOINTS.getActiveUserLeads
      );
      log("getActiveUserLeads:SUCCESS", { count: response.data.data?.length || 0 });
      return response.data.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("getActiveUserLeads:ERROR", errMsg);
      throw new Error(errMsg || "Failed to fetch user's active leads");
    }
  },

  /**
   * Get active leads purchased by the current authenticated provider
   * @returns List of active leads purchased by the provider
   */
  getActiveProviderLeads: async (): Promise<Lead[]> => {
    log("getActiveProviderLeads:START");
    try {
      const response = await api.get<ActiveProviderLeadsResponse>(
        ENDPOINTS.getActiveProviderLeads
      );
      log("getActiveProviderLeads:SUCCESS", { count: response.data.data?.length || 0 });
      return response.data.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("getActiveProviderLeads:ERROR", errMsg);
      throw new Error(errMsg || "Failed to fetch provider's active leads");
    }
  },

  /**
   * Cancel a pending reservation on a specific lead
   * @param leadId The ID of the lead to cancel reservation for
   * @returns Confirmation of cancellation with reservation ID
   */
  cancelReservation: async (leadId: string): Promise<{ status: string; message: string; data: { reservation_id: string } }> => {
    log("cancelReservation:START", { leadId });
    try {
      const response = await api.post<{ status: string; message: string; data: { reservation_id: string } }>(
        ENDPOINTS.cancelReservation(leadId)
      );
      log("cancelReservation:SUCCESS", response.data);
      return response.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("cancelReservation:ERROR", errMsg);
      throw new Error(errMsg || "Failed to cancel reservation");
    }
  },
};
