import createContextHook from '@nkzw/create-context-hook';
import { useState, useCallback, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Device, Chat, Message } from '@/types/chat';
import { CURRENT_DEVICE, MOCK_DEVICES, MOCK_CHATS } from '@/constants/mockData';

export const [ChatProvider, useChat] = createContextHook(() => {
  const [devices, setDevices] = useState<Device[]>([]);
  const [chats, setChats] = useState<Chat[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  const devicesQuery = useQuery({
    queryKey: ['devices'],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem('devices');
      return stored ? JSON.parse(stored) : MOCK_DEVICES;
    },
  });

  const chatsQuery = useQuery({
    queryKey: ['chats'],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem('chats');
      return stored ? JSON.parse(stored, (key, value) => {
        if (key === 'timestamp' || key === 'lastSeen') {
          return new Date(value);
        }
        return value;
      }) : MOCK_CHATS;
    },
  });

  const { mutate: saveDevices } = useMutation({
    mutationFn: async (updatedDevices: Device[]) => {
      await AsyncStorage.setItem('devices', JSON.stringify(updatedDevices));
      return updatedDevices;
    },
  });

  const { mutate: saveChats } = useMutation({
    mutationFn: async (updatedChats: Chat[]) => {
      await AsyncStorage.setItem('chats', JSON.stringify(updatedChats));
      return updatedChats;
    },
  });

  useState(() => {
    if (devicesQuery.data) {
      setDevices(devicesQuery.data);
    }
  });

  useState(() => {
    if (chatsQuery.data) {
      setChats(chatsQuery.data);
    }
  });

  const startScanning = useCallback(() => {
    setIsScanning(true);
    setTimeout(() => {
      const updatedDevices = [...devices];
      setDevices(updatedDevices);
      saveDevices(updatedDevices);
      setIsScanning(false);
    }, 2000);
  }, [devices, saveDevices]);

  const sendMessage = useCallback((chatId: string, content: string) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      senderId: CURRENT_DEVICE.id,
      senderName: CURRENT_DEVICE.name,
      content,
      timestamp: new Date(),
      type: 'text',
      delivered: false,
      read: false,
    };

    const updatedChats = chats.map((chat) => {
      if (chat.id === chatId) {
        return {
          ...chat,
          messages: [...chat.messages, newMessage],
          lastMessage: newMessage,
        };
      }
      return chat;
    });

    setChats(updatedChats);
    saveChats(updatedChats);

    setTimeout(() => {
      const delivered = updatedChats.map((chat) => {
        if (chat.id === chatId) {
          return {
            ...chat,
            messages: chat.messages.map((msg) =>
              msg.id === newMessage.id ? { ...msg, delivered: true } : msg
            ),
          };
        }
        return chat;
      });
      setChats(delivered);
      saveChats(delivered);
    }, 500);
  }, [chats, saveChats]);

  const startChat = useCallback((device: Device) => {
    const existingChat = chats.find(
      (chat) => !chat.isGroup && chat.participants[0].id === device.id
    );

    if (existingChat) {
      return existingChat.id;
    }

    const newChat: Chat = {
      id: `chat-${Date.now()}`,
      participants: [device],
      messages: [],
      isGroup: false,
      unreadCount: 0,
    };

    const updatedChats = [newChat, ...chats];
    setChats(updatedChats);
    saveChats(updatedChats);

    return newChat.id;
  }, [chats, saveChats]);

  const markAsRead = useCallback((chatId: string) => {
    const updatedChats = chats.map((chat) => {
      if (chat.id === chatId) {
        return {
          ...chat,
          unreadCount: 0,
          messages: chat.messages.map((msg) => ({ ...msg, read: true })),
        };
      }
      return chat;
    });
    setChats(updatedChats);
    saveChats(updatedChats);
  }, [chats, saveChats]);

  return {
    devices,
    chats,
    isScanning,
    startScanning,
    sendMessage,
    startChat,
    markAsRead,
    currentDevice: CURRENT_DEVICE,
    isLoading: devicesQuery.isLoading || chatsQuery.isLoading,
  };
});

export function useChatById(chatId: string) {
  const { chats } = useChat();
  return useMemo(() => chats.find((chat) => chat.id === chatId), [chats, chatId]);
}
