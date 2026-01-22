import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { TokenManager } from '@/modules/auth/services/token-manager';
import { Platform } from 'react-native';
import { isInDev } from '@/utils';

export const useChatSocket = (port: number) => {
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  const prodHost = process.env.EXPO_PUBLIC_BACKEND_URL;
  const localhost = '127.0.0.1';
  const androidHost = '10.0.2.2';
  const host = isInDev() ? (Platform.OS === 'android' ? androidHost : localhost) : prodHost;
  const CHAT_URL = `http://${host}:${port}`;

  useEffect(() => {
    const initSocket = async () => {
      const token = await TokenManager.getToken();
      if (!token) return;

      socketRef.current = io(CHAT_URL, {
        auth: { token },
        autoConnect: false,
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      });

      socketRef.current.on('connect', () => {
        console.log('Socket connected');
        setIsConnected(true);
      });

      socketRef.current.on('disconnect', () => {
        console.log('Socket disconnected');
        setIsConnected(false);
      });

      socketRef.current.on('connect_error', (error) => {
        console.error('Socket connection error:', error);
      });

      socketRef.current.connect();
    };

    initSocket();

    return () => {
      socketRef.current?.disconnect();
    };
  }, [port]);

  const connect = () => {
    socketRef.current?.connect();
  };

  const disconnect = () => {
    socketRef.current?.disconnect();
  };

  return {
    socket: socketRef.current,
    isConnected,
    connect,
    disconnect,
  };
};
