import { UserRole } from "@/modules/auth/types";
import { usePromptOverlayStore, useUserStore } from "@/store";
import { useCallback, useEffect, useState } from "react";
import { Message } from "../types";
import { useSendMessage } from "./useChatQueries";
import { useSTSByChatRoom } from "./sts-hooks";
import { useChatRoom } from "../libs/socket";
import { USER_ROLES } from "@/consts";
import { usePublicProviderQuery } from "@/modules/profile/hooks/usePublicProvider";
import { ProfileService } from "@/modules/profile/services/profile-api";
import { useQuery } from "@tanstack/react-query";

const SortChats = (a: Message, b: Message) => {
  const aDate = new Date(a.timestamp);
  const bDate = new Date(b.timestamp);
  if (aDate < bDate) return -1;
  if (aDate > bDate) return 1;
  return 0;
};

export const useChat = ({ provider_id, su, leadId, room_id, isAwarded }: {
  provider_id: string,
  su: string,
  leadId: string,
  room_id: string,
  isAwarded?: boolean
}) => {
  const currentUser = useUserStore((state) => state.profile);
  const currentUserId = currentUser?.id;
  const isServiceProvider = currentUser?.role === UserRole.SERVICE_PROVIDER;

  const { data: stsData, isLoading: stsLoading, isError: stsError } = useSTSByChatRoom(room_id);
  const [messages, setMessages] = useState<Message[]>([]);

  const { data: providerData } = usePublicProviderQuery(provider_id);
  const { data: serviceUserData } = useQuery({
    queryKey: ["serviceUser", su],
    queryFn: () => ProfileService.getServiceUserPublic(su),
    enabled: !!su
  });

  const providerName = providerData?.user?.full_name || 'the service provider';
  const serviceUserName = serviceUserData?.full_name || 'the client';

  const { messages: socketMessages, sendMessage: socketSendMessage, getHistory, emitTyping, joined } = useChatRoom(room_id, leadId);

  //const sendMessageMutation = useSendMessage();

  const safelyAddNewMessages = useCallback((messages: Message[]) => {
    setMessages((prevMessages) => {
      // Create STS system messages array
      const stsMessages: Message[] = [];

      // Add initiated system message
      if (stsData?.initiated_at) {
        const content = isServiceProvider
          ? `You have been contracted by ${serviceUserName} for this job. Please confirm when you arrive at the location.`
          : `You have contracted ${providerName} as your service provider, they should arrive shortly. Kindly let us know when they arrive.`;
        stsMessages.push({
          id: 'sts-initiated',
          content,
          timestamp: stsData.initiated_at,
          senderId: 'system',
          userId: '',
        });
      }

      // Add onsite system message
      if (stsData?.onsite_at) {
        const content = isServiceProvider
          ? `Please confirm if you have arrived at ${serviceUserName}'s location?`
          : `Please confirm if ${providerName} has arrived at your location?`;
        stsMessages.push({
          id: 'sts-onsite',
          content,
          timestamp: stsData.onsite_at,
          senderId: 'system',
          userId: '',
        });
      }

      // Add completed system message
      if (stsData?.completed_at) {
        const content = isServiceProvider
          ? `You confirmed that the job has been completed for ${serviceUserName}.`
          : `You confirmed that ${providerName} has completed this job.`;
        stsMessages.push({
          id: 'sts-completed',
          content,
          timestamp: stsData.completed_at,
          senderId: 'system',
          userId: '',
        });
      }

      // Filter out duplicates from new regular messages
      const newMessages = messages.filter(
        (msg) => !prevMessages.some((m) => m.id === msg.id)
      );

      // Filter out STS messages that already exist
      const newStsMessages = stsMessages.filter(
        (msg) => !prevMessages.some((m) => m.id === msg.id)
      );

      // Combine and sort all messages chronologically
      return [...newMessages, ...newStsMessages, ...prevMessages].sort(SortChats);
    });
  }, [setMessages, SortChats, stsData]);

  // Use socket messages
  useEffect(() => {
    safelyAddNewMessages(socketMessages);
  }, [socketMessages, stsData?.current_state]);

  const loadMoreMessages = useCallback(() => {
    getHistory({ limit: 40, before: messages[0]?.id });
  }, []);

  const Alert = usePromptOverlayStore((state) => state.show);
  const sendMessage = async (content: string): Promise<void> => {
    let message = content;
    try {
      const json = await JSON.parse(content);
      message = json.caption;
    } catch (e) {
      console.log("MSSAGE NOT JSON", e)
    }

    if (!room_id) throw new Error("No chat room selected");

    // Check for sensitive content
    const phonePattern = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
    const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
    const hasSensitive = phonePattern.test(message) || emailPattern.test(message);

    if (hasSensitive && !isAwarded) {
      const userRole = currentUser?.role;
      const isServiceUser = userRole === USER_ROLES.SERVICE_USER
      const message = isServiceUser
        ? "Cannot share contact details unless you have been awarded this job."
        : "Sensitive details are blocked. Details such as private phone numbers, emails and contact options cannot be shared via chat.";
      Alert('Notice', message);
      return;
    }

    const tempId = `tmp-${Date.now()}`;
    // Optimistic update
    setMessages((prevMessages) => {
      return [
        ...prevMessages,
        {
          id: tempId,
          content,
          status: "sending",
          timestamp: new Date().toISOString(),
          senderId: currentUserId,
          userId: currentUserId,
        } as Message,
      ];
    });

    // Send via socket
    socketSendMessage({
      message: content,
      tempId: tempId,
    }, (res) => {

      if (res.ok) {
        setMessages((prevMessages) => {
          return prevMessages.filter((msg) =>
            msg.id === tempId ? false : true
          );
        });

      } else {
        setMessages((prevMessages) => {
          return prevMessages.map((msg) =>
            msg.id === tempId ? { ...msg, status: "failed" } : msg
          );
        });

        if (messages.length <= 1 && currentUser?.role === UserRole.SERVICE_PROVIDER)
          Alert(
            "Error",
            "Service User must start a chat with this lead before Providers can send messages",
          );
      }
    });
  };

  return {
    messages,
    loading: false,
    error: null,
    sendMessage,
    loadMoreMessages,
    emitTyping,
    joined,
  };
};
