import { ENDPOINTS } from "@/consts/endpoints";
import api from "@/libs/axios";
import { log } from "@/libs/logger";
import { extractAxiosError } from "@/utils/extractAxiosError";
import {
  CreateSTSRequest,
  STSResponse,
  STSStateResponse,
  UpdateSTSStateRequest,
} from "../types/sts";

export const STSService = {
  /**
   * Create a new STS record for a lead
   * @param data The request data containing lead_id, chat_room_id, service_user_id, and service_provider_id
   * @returns The created STS record
   */
  createSTS: async (data: CreateSTSRequest): Promise<STSResponse> => {
    console.log("createSTS:START", { leadId: data.lead_id });
    try {
      const response = await api.post<{ data: STSResponse }>(ENDPOINTS.createSTS, data);
      console.log("createSTS:SUCCESS", response.data?.data);
      return response.data?.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      console.log("createSTS:ERROR", errMsg);
      throw new Error(errMsg || "Failed to create STS record");
    }
  },

  /**
   * Update the state of an STS record for a lead
   * @param leadId The lead ID
   * @param data The state update data
   * @returns The updated STS record
   */
  updateSTSState: async (
    leadId: string,
    data: UpdateSTSStateRequest
  ): Promise<STSResponse> => {
    log("updateSTSState:START", { leadId, state: data.state });
    try {
      const response = await api.put<{ data: STSResponse }>(
        ENDPOINTS.updateSTSState(leadId),
        data
      );
      log("updateSTSState:SUCCESS", response.data?.data);
      return response.data?.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("updateSTSState:ERROR", errMsg);
      throw new Error(errMsg || "Failed to update STS state");
    }
  },

  /**
   * Get STS record by lead ID
   * @param leadId The lead ID
   * @returns The STS record for the lead
   */
  getSTSByLead: async (leadId: string): Promise<STSResponse> => {
    log("getSTSByLead:START", { leadId });
    try {
      const response = await api.get<{ data: STSResponse }>(
        ENDPOINTS.getSTSByLead(leadId)
      );
      log("getSTSByLead:SUCCESS", response.data?.data);
      return response.data?.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("getSTSByLead:ERROR", errMsg);
      throw new Error(errMsg || "Failed to fetch STS by lead");
    }
  },

  /**
   * Get STS record by ID
   * @param id The STS record ID
   * @returns The STS record
   */
  getSTSById: async (id: string): Promise<STSResponse> => {
    log("getSTSById:START", { id });
    try {
      const response = await api.get<{ data: STSResponse }>(ENDPOINTS.getSTSById(id));
      log("getSTSById:SUCCESS", response.data?.data);
      return response.data?.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("getSTSById:ERROR", errMsg);
      throw new Error(errMsg || "Failed to fetch STS by ID");
    }
  },

  /**
   * Get STS record by chat room ID
   * @param chatRoomId The chat room ID
   * @returns The STS record for the chat room
   */
  getSTSByChatRoom: async (chatRoomId: string): Promise<STSResponse> => {
    log("getSTSByChatRoom:START", { chatRoomId });
    try {
      const response = await api.get<{ data: STSResponse }>(
        ENDPOINTS.getSTSByChatRoom(chatRoomId)
      );
      log("getSTSByChatRoom:SUCCESS", response.data?.data);
      return response?.data?.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("getSTSByChatRoom:ERROR", errMsg);
      throw new Error(errMsg || "Failed to fetch STS by chat room");
    }
  },

  /**
   * Get the current state of STS for a lead
   * @param leadId The lead ID
   * @returns The current STS state
   */
  getSTSState: async (leadId: string): Promise<STSStateResponse> => {
    log("getSTSState:START", { leadId });
    try {
      const response = await api.get<{ data: STSStateResponse }>(ENDPOINTS.getSTSState(leadId));
      log("getSTSState:SUCCESS", response.data?.data);
      return response.data?.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      log("getSTSState:ERROR", errMsg);
      throw new Error(errMsg || "Failed to fetch STS state");
    }
  },
};
