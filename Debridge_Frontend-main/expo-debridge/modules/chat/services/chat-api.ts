import { ENDPOINTS } from "@/consts/endpoints";
import { logMessage } from "@/libs";
import api from "@/libs/axios";
import { extractAxiosError } from "@/utils/extractAxiosError";
import {
  ChatMessagesResponse,
  CreateChatRoomRequest,
  CreateChatRoomResponse,
  FetchMessagesParams,
  FindChatRoomResponse,
  SendMessageRequest,
  SendMessageResponse,
} from "../types";

export const ChatApiService = {
  /**
   * Create a new chat room for a lead
   * @param data The request data containing lead_id
   * @returns The created chat room ID
   */
  createChatRoom: async (data: CreateChatRoomRequest): Promise<CreateChatRoomResponse> => {
    logMessage('CHAT SERVICE', 'createChatRoom START', { data });
    try {
      const response = await api.post<CreateChatRoomResponse>(
        ENDPOINTS.createChatRoom,
        data
      );
      logMessage('CHAT SERVICE', 'createChatRoom SUCCESS', response.data);
      return response.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      logMessage('CHAT SERVICE', 'createChatRoom ERROR', errMsg);
      throw new Error(errMsg || "Failed to create chat room");
    }
  },

  /**
   * Find an existing chat room by lead ID
   * @param leadId The ID of the lead
   * @returns The chat room ID if found, null otherwise
   */
  findChatByLead: async (leadId: string, providerId: string): Promise<FindChatRoomResponse | null> => {
    console.log('CHAT SERVICE', 'getChatByLead START', { leadId, providerId, url: ENDPOINTS.getChatByLead });
    try {
      const response = await api.get<{ rooms: FindChatRoomResponse[] }>(
        ENDPOINTS.getChatByLead, {
        params: {
          lead_id: leadId,
          provider_id: providerId || ''
        }
      }
      );
      console.log('CHAT SERVICE', 'getChatByLead SUCCESS', response.data);
      return response.data.rooms.at(0) || null;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      console.log('CHAT SERVICE', 'getChatByLead ERROR', errMsg);
      throw new Error(errMsg || "Failed to find chat by lead");
    }
  },

  /**
   * Fetch chat messages for a lead with pagination
   * @param params The request parameters including leadId, limit, and optional before cursor
   * @returns The chat messages and optional next cursor for pagination
   */
  fetchMessages: async (params: FetchMessagesParams): Promise<ChatMessagesResponse> => {
    const { leadId, limit = 50, before, providerId } = params;
    logMessage('CHAT SERVICE', 'fetchMessages START', params);

    try {
      const response = await api.get<ChatMessagesResponse>(
        ENDPOINTS.fetchChatMessages(leadId, providerId),
        { params: { limit, before } }
      );
      logMessage('CHAT SERVICE', 'fetchMessages SUCCESS', { count: response.data.messages.length });
      return response.data;

    } catch (error) {
      const errMsg = extractAxiosError(error);
      logMessage('CHAT SERVICE', 'fetchMessages ERROR', errMsg);
      throw new Error(errMsg || "Failed to fetch chat messages");
    }
  },

  /**
   * Send a message to a chat room
   * @param leadId The ID of the lead/chat room
   * @param message The message content
   * @returns The sent message details
   */
  sendMessage: async (leadId: string, providerId: string, message: string): Promise<SendMessageResponse> => {
    logMessage('CHAT SERVICE', 'sendMessage START', { leadId, message: message.substring(0, 50) + '...' });

    try {
      const response = await api.post<SendMessageResponse>(
        ENDPOINTS.sendChatMessage(leadId, providerId),
        { message } as SendMessageRequest
      );
      logMessage('CHAT SERVICE', 'sendMessage SUCCESS', { messageId: response.data.id });
      return response.data;
    } catch (error) {
      const errMsg = extractAxiosError(error);
      logMessage('CHAT SERVICE', 'sendMessage ERROR', errMsg);
      throw new Error(errMsg || "Failed to send message");
    }
  },
};

// Legacy API (keep for backward compatibility)
export const ChatAPI = {
  sendMessage: async (messageData: { message: string; leadId: string; userId: string, providerId: string }) => {
    return ChatApiService.sendMessage(messageData.leadId, messageData.providerId, messageData.message);
  },
};
