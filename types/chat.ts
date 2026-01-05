export interface Device {
  id: string;
  name: string;
  status: 'online' | 'offline' | 'away';
  lastSeen?: Date;
  ipAddress?: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: Date;
  type: 'text' | 'image' | 'file';
  delivered: boolean;
  read: boolean;
}

export interface Chat {
  id: string;
  participants: Device[];
  messages: Message[];
  isGroup: boolean;
  name?: string;
  lastMessage?: Message;
  unreadCount: number;
}
