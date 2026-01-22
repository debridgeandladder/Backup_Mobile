import { io, Socket } from 'socket.io-client';
import { Message } from '../types';

class SocketService {
  private socket: Socket | null = null;
  private isConnected = false;

  connect(token: string): void {
    if (this.socket?.connected) return;

    this.socket = io(process.env.EXPO_PUBLIC_SOCKET_URL || 'ws://localhost:3001', {
      auth: { token },
      transports: ['websocket'],
    });

    this.socket.on('connect', () => {
      this.isConnected = true;
      console.log('Socket connected');
    });

    this.socket.on('disconnect', () => {
      this.isConnected = false;
      console.log('Socket disconnected');
    });
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  // Join a chat room
  joinChat(chatId: string): void {
    if (this.socket) {
      this.socket.emit('join_chat', chatId);
    }
  }

  // Leave a chat room
  leaveChat(chatId: string): void {
    if (this.socket) {
      this.socket.emit('leave_chat', chatId);
    }
  }

  // Send a message
  sendMessage(chatId: string, message: string): void {
    if (this.socket) {
      this.socket.emit('send_message', { chatId, message });
    }
  }

  // Listen for new messages
  onMessage(callback: (message: Message) => void): void {
    if (this.socket) {
      this.socket.on('new_message', callback);
    }
  }

  // Listen for typing indicators
  onTyping(callback: (data: { chatId: string; userId: string; isTyping: boolean }) => void): void {
    if (this.socket) {
      this.socket.on('typing', callback);
    }
  }

  // Send typing indicator
  sendTyping(chatId: string, isTyping: boolean): void {
    if (this.socket) {
      this.socket.emit('typing', { chatId, isTyping });
    }
  }

  getConnectionStatus(): boolean {
    return this.isConnected;
  }
}

export const socketService = new SocketService();
