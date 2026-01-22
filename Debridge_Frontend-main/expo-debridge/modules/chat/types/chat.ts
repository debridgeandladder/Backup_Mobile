// Chat-related type definitions
export type ChatRoomPageLocalParams = {
  lead_id: string;
  su: string;
  sp: string;
  room_id: string;
};
export interface ChatMessage {
  id: string;
  local_id?: string;
  userId: string;
  content: string;
  timestamp: string;
  senderId: string;
  status?: "sending" | "failed" | "sent";
}

export interface ChatRoom {
  room_id: string;
  lead_id: string;
  created_at: string;
  updated_at: string;
}

export interface ChatMessagesResponse {
  messages: ChatMessage[];
  nextCursor?: string;
}

export interface CreateChatRoomRequest {
  lead_id: string;
  provider_id: string;
}

export interface CreateChatRoomResponse {
  room_id: string;
}

export interface FindChatRoomResponse {
  room_id: string | null;
  provider_id: string;
}

export interface SendMessageRequest {
  message: string;
}

export interface SendMessageResponse {
  id: string;
  room_id: string;
  user_id: string;
  sender_id: string;
  lead_id: string;
  message: string;
  sent_at: string;
}

// Legacy types (keep for backward compatibility)
export interface Message extends ChatMessage { }

export interface ChatMessageInput {
  message: string;
  leadId: string;
  userId: string;
}

export interface FetchMessagesParams {
  leadId: string;
  providerId: string;
  limit?: number;
  before?: string;
}
