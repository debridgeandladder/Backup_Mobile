/**
 * Query keys for chat-related API calls
 * Follows the pattern of other modules like profile-query-keys.ts
 */

export const chatKeys = {
  all: ['chats'] as const,

  // Chat room queries
  chatRoom: (leadId: string, providerId: string) =>
    [...chatKeys.all, 'room', leadId, providerId] as const,

  // Messages queries
  messages: (leadId: string, providerId: string) =>
    [...chatKeys.all, 'messages', leadId, providerId] as const,

  messageList: (leadId: string, providerId: string, params?: { limit?: number; before?: string }) =>
    [...chatKeys.messages(leadId, providerId), { ...params }] as const,
} as const;
