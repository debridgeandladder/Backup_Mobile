import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { chatKeys } from '../constants/chat-query-keys';
import { ChatApiService } from '../services/chat-api';
import { CreateChatRoomRequest, FetchMessagesParams } from '../types';

export const useChatRoom = (leadId: string, providerId: string, options?: { staleTime?: number; refetchInterval?: number }) => {
  const { staleTime = 1000 * 3, refetchInterval } = options || {};
  return useQuery({
    queryKey: chatKeys.chatRoom(leadId, providerId),
    queryFn: () => ChatApiService.findChatByLead(leadId, providerId),
    enabled: !!leadId,
    staleTime,
    refetchInterval,
  });
};

export const useCreateChatRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateChatRoomRequest) =>
      ChatApiService.createChatRoom(data),
    onSuccess: (data, variables) => {
      // Invalidate and refetch the chat room query
      queryClient.invalidateQueries({
        queryKey: chatKeys.chatRoom(variables.lead_id, variables.provider_id)
      });
    },
  });
};

export const useChatMessages = (params: FetchMessagesParams) => {
  const { leadId, limit = 50, before, providerId } = params;


  console.log("FETCHING MESSAGES QUERY", { leadId, limit, before, providerId });
  return useQuery({
    queryKey: chatKeys.messageList(leadId, providerId, { limit, before }),
    queryFn: () => {
      console.log("FETCHING MESSAGES QUERY", { leadId, limit, before, providerId });
      return ChatApiService.fetchMessages({ leadId, limit, before, providerId });
    },
    enabled: Boolean(leadId && providerId),
    //refetchInterval: 1000,
    //refetchOnWindowFocus: true,
  });
};

export const useSendMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ leadId, message, providerId }: { leadId: string; message: string, providerId: string }) =>
      ChatApiService.sendMessage(leadId, providerId, message),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({
        queryKey: chatKeys.messages(variables.leadId, variables.providerId)
      });
    },
  });
};

export const useChatByLead = useChatRoom;
