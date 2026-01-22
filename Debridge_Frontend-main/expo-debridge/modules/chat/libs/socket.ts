import { useChatSocket as useGlobalChatSocket } from '@/libs/socket';
import { useEffect, useState } from 'react';

export const useChatRoom = (roomId?: string, leadId?: string) => {
  const { socket } = useGlobalChatSocket(3005);
  const [messages, setMessages] = useState<any[]>([]);
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    if (!socket || (!roomId && !leadId)) return;

    socket.emit(
      "join_room",
      { roomId, leadId },
      (res: { ok?: boolean; error?: string; roomId?: string }) => {
        if (!res?.ok) {
          console.error("join_room error:", res.error);
          return;
        }
        setJoined(true);
        const finalRoomId = res.roomId;

        // get history
        getHistory(
          { limit: 40, },
          (historyRes: any) => {
            if (historyRes.ok) {
              setMessages(historyRes.messages);
            }
          }
        );
      }
    );

    // socket listeners
    socket.on("message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    socket.on("user_joined", (u) => console.log("user joined:", u));
    socket.on("user_left", (u) => console.log("user left:", u));

    // cleanup
    return () => {
      if (joined) {
        socket.emit("leave_room", { roomId, leadId });
      }
      socket.off("message");
      socket.off("user_joined");
      socket.off("user_left");
    };
  }, [socket, roomId, leadId]);

  const sendMessage = (message: Partial<{
    roomId?: string;
    leadId?: string;
    message: string;
    tempId?: string;
  }>, callback?: (res: any) => void) => {
    const payload = { roomId, leadId, ...message };
    socket?.emit("send_message", payload, (res: any) => {
      if (res?.error) console.error("send_message error:", res.error);
      callback?.(res);
    });
  };

  const emitTyping = (isTyping: boolean) => {
    socket?.emit("typing", { roomId, leadId, isTyping });
  };

  const getHistory = (payload: { limit?: number, before?: string }, callback?: (res: any) => void) => {
    const { limit, before } = payload;
    socket?.emit("get_history", { roomId, limit, before }, callback);
  };

  return { messages, sendMessage, emitTyping, getHistory, joined };
};
