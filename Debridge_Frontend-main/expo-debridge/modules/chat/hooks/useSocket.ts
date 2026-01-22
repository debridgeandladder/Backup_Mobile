import { useEffect, useRef } from 'react';
import { socketService } from '../services';
import { Message } from '../types';

export const useSocket = (token: string) => {
  const isConnected = useRef(false);

  useEffect(() => {
    if (token && !isConnected.current) {
      socketService.connect(token);
      isConnected.current = true;
    }

    return () => {
      if (isConnected.current) {
        socketService.disconnect();
        isConnected.current = false;
      }
    };
  }, [token]);

  const joinChat = (chatId: string) => {
    socketService.joinChat(chatId);
  };

  const leaveChat = (chatId: string) => {
    socketService.leaveChat(chatId);
  };

  const sendMessage = (chatId: string, message: string) => {
    socketService.sendMessage(chatId, message);
  };

  const onMessage = (callback: (message: Message) => void) => {
    socketService.onMessage(callback);
  };

  const onTyping = (callback: (data: { chatId: string; userId: string; isTyping: boolean }) => void) => {
    socketService.onTyping(callback);
  };

  const sendTyping = (chatId: string, isTyping: boolean) => {
    socketService.sendTyping(chatId, isTyping);
  };

  return {
    isConnected: socketService.getConnectionStatus(),
    joinChat,
    leaveChat,
    sendMessage,
    onMessage,
    onTyping,
    sendTyping,
  };
};
