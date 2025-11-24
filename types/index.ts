export interface ChatItem {
  id: string;
  name: string;
  avatar: string;
  lastMessage?: string;
  timestamp: string;
  unreadCount?: number;
  isTyping?: boolean;
  isRead?: boolean;
}

export type TabType = 'Chat' | 'Status' | 'Calls';

