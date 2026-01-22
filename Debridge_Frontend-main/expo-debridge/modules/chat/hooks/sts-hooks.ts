import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { STSService } from "../services";
import {
  CreateSTSRequest,
  STSResponse,
  STSStateResponse,
  UpdateSTSStateRequest,
} from "../types/sts";
import { useEffect } from "react";
import { requestKeys } from "@/modules/service-requests/hooks";
import { startOfDay } from "date-fns";

// Query keys for STS
const stsKeys = {
  all: () => ["sts"] as const,
  byLead: (leadId: string) => [...stsKeys.all(), "lead", leadId] as const,
  byId: (id: string) => [...stsKeys.all(), "id", id] as const,
  byChatRoom: (chatRoomId: string) => [...stsKeys.all(), "chat-room", chatRoomId] as const,
  state: (leadId: string) => [...stsKeys.all(), "state", leadId] as const,
};

/**
 * Hook to create a new STS record
 */
export const useCreateSTSMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<STSResponse, Error, CreateSTSRequest>({
    mutationFn: (data) => STSService.createSTS(data),
    onSuccess: (data, variables) => {
      // Invalidate relevant queries after successful STS creation
      queryClient.invalidateQueries({
        queryKey: stsKeys.byLead(variables.lead_id),
      });
      queryClient.invalidateQueries({
        queryKey: stsKeys.byChatRoom(variables.chat_room_id),
      });
      queryClient.invalidateQueries({
        queryKey: stsKeys.state(variables.lead_id),
      });
    },
  });
};

/**
 * Hook to update STS state
 */
export const useUpdateSTSStateMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<
    STSResponse,
    Error,
    { leadId: string; data: UpdateSTSStateRequest }
  >({
    mutationFn: ({ leadId, data }) => STSService.updateSTSState(leadId, data),
    onSuccess: (data, variables) => {
      // Invalidate relevant queries after successful state update
      queryClient.invalidateQueries({
        queryKey: stsKeys.byLead(variables.leadId),
      });
      queryClient.invalidateQueries({
        queryKey: stsKeys.byId(data.id),
      });
      queryClient.invalidateQueries({
        queryKey: stsKeys.byChatRoom(data.chat_room_id),
      });
      queryClient.invalidateQueries({
        queryKey: stsKeys.state(variables.leadId),
      });
    },
  });
};

/**
 * Hook to get STS by lead ID
 */
export const useSTSByLead = (leadId: string, options?: { enabled?: boolean; staleTime?: number; refetchInterval?: number }) => {
  const { enabled = true, staleTime = 1000 * 60 * 5, refetchInterval } = options || {};
  return useQuery<STSResponse | null>({
    queryKey: stsKeys.byLead(leadId),
    queryFn: () => STSService.getSTSByLead(leadId),
    enabled: enabled && Boolean(leadId),
    staleTime,
    refetchInterval,
  });
};

/**
 * Hook to get STS by ID
 */
export const useSTSById = (id: string, enabled: boolean = true) => {
  return useQuery<STSResponse | null>({
    queryKey: stsKeys.byId(id),
    queryFn: () => STSService.getSTSById(id),
    enabled: enabled && Boolean(id),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

/**
 * Hook to get STS by chat room ID
 */
export const useSTSByChatRoom = (
  chatRoomId: string,
  enabled: boolean = true
) => {
  return useQuery<STSResponse | null>({
    queryKey: stsKeys.byChatRoom(chatRoomId),
    queryFn: () => STSService.getSTSByChatRoom(chatRoomId),
    enabled: enabled && Boolean(chatRoomId),
    staleTime: 1000, // 5 minutes
    refetchInterval: 3000,
  });
};

/**
 * Hook to get STS current state for a lead
 */
export const useSTSState = (leadId: string, enabled: boolean = true) => {
  return useQuery<STSStateResponse | null>({
    queryKey: stsKeys.state(leadId),
    queryFn: () => STSService.getSTSState(leadId),
    enabled: enabled && Boolean(leadId),
    staleTime: 1000 * 30, // 30 seconds - more frequent updates for state
  });
}


export const useSTSForSU = (data: {
  chatroom_id: string,
  leadId: string,
  provider_id: string,
  su: string,
  room_id: string
},) => {

}
