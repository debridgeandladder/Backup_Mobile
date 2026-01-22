// Notification-related type definitions
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  category: 'request' | 'chat' | 'system' | 'payment';
  isRead: boolean;
  userId: string;
  data?: Record<string, any>;
  createdAt: Date;
  readAt?: Date;
}

export interface NotificationSettings {
  pushNotifications: boolean;
  emailNotifications: boolean;
  smsNotifications: boolean;
  categories: {
    request: boolean;
    chat: boolean;
    system: boolean;
    payment: boolean;
  };
}

export interface NotificationFilters {
  isRead?: boolean;
  type?: string;
  category?: string;
  dateFrom?: Date;
  dateTo?: Date;
}
