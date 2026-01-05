import { Device, Chat, Message } from '@/types/chat';

export const CURRENT_DEVICE: Device = {
  id: 'device-0',
  name: 'My Phone',
  status: 'online',
  ipAddress: '192.168.1.100',
};

export const MOCK_DEVICES: Device[] = [
  {
    id: 'device-1',
    name: 'Sarah\'s iPhone',
    status: 'online',
    ipAddress: '192.168.1.101',
  },
  {
    id: 'device-2',
    name: 'John\'s MacBook',
    status: 'online',
    ipAddress: '192.168.1.102',
  },
  {
    id: 'device-3',
    name: 'Mike\'s iPad',
    status: 'away',
    lastSeen: new Date(Date.now() - 1000 * 60 * 5),
    ipAddress: '192.168.1.103',
  },
  {
    id: 'device-4',
    name: 'Emma\'s Android',
    status: 'offline',
    lastSeen: new Date(Date.now() - 1000 * 60 * 30),
    ipAddress: '192.168.1.104',
  },
  {
    id: 'device-5',
    name: 'Alex\'s Laptop',
    status: 'online',
    ipAddress: '192.168.1.105',
  },
];

const generateMockMessages = (deviceId: string, deviceName: string): Message[] => {
  const now = Date.now();
  return [
    {
      id: `msg-${deviceId}-1`,
      senderId: deviceId,
      senderName: deviceName,
      content: 'Hey! Are you on the same network?',
      timestamp: new Date(now - 1000 * 60 * 60),
      type: 'text',
      delivered: true,
      read: true,
    },
    {
      id: `msg-${deviceId}-2`,
      senderId: CURRENT_DEVICE.id,
      senderName: CURRENT_DEVICE.name,
      content: 'Yes! This is cool, no internet needed 🎉',
      timestamp: new Date(now - 1000 * 60 * 58),
      type: 'text',
      delivered: true,
      read: true,
    },
    {
      id: `msg-${deviceId}-3`,
      senderId: deviceId,
      senderName: deviceName,
      content: 'Perfect for our dorm network!',
      timestamp: new Date(now - 1000 * 60 * 10),
      type: 'text',
      delivered: true,
      read: false,
    },
  ];
};

export const MOCK_CHATS: Chat[] = [
  {
    id: 'chat-1',
    participants: [MOCK_DEVICES[0]],
    messages: generateMockMessages(MOCK_DEVICES[0].id, MOCK_DEVICES[0].name),
    isGroup: false,
    unreadCount: 1,
    lastMessage: {
      id: 'msg-device-1-3',
      senderId: MOCK_DEVICES[0].id,
      senderName: MOCK_DEVICES[0].name,
      content: 'Perfect for our dorm network!',
      timestamp: new Date(Date.now() - 1000 * 60 * 10),
      type: 'text',
      delivered: true,
      read: false,
    },
  },
  {
    id: 'chat-2',
    participants: [MOCK_DEVICES[1]],
    messages: generateMockMessages(MOCK_DEVICES[1].id, MOCK_DEVICES[1].name),
    isGroup: false,
    unreadCount: 0,
    lastMessage: {
      id: 'msg-device-2-3',
      senderId: MOCK_DEVICES[1].id,
      senderName: MOCK_DEVICES[1].name,
      content: 'Perfect for our dorm network!',
      timestamp: new Date(Date.now() - 1000 * 60 * 45),
      type: 'text',
      delivered: true,
      read: true,
    },
  },
];
