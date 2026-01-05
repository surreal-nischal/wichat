import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Stack, router } from 'expo-router';
import { Wifi, Circle, MessageCircle } from 'lucide-react-native';
import { useChat } from '@/contexts/ChatContext';
import { Device } from '@/types/chat';

export default function DiscoverScreen() {
  const { devices, isScanning, startScanning, startChat } = useChat();

  const handleStartChat = (device: Device) => {
    const chatId = startChat(device);
    router.push(`/chat/${chatId}`);
  };

  const renderDevice = ({ item }: { item: Device }) => {
    const statusColor =
      item.status === 'online' ? '#10b981' : item.status === 'away' ? '#f59e0b' : '#6b7280';

    return (
      <TouchableOpacity
        style={styles.deviceCard}
        onPress={() => handleStartChat(item)}
        activeOpacity={0.7}
      >
        <View style={styles.deviceInfo}>
          <View style={styles.deviceHeader}>
            <Text style={styles.deviceName}>{item.name}</Text>
            <View style={styles.statusContainer}>
              <Circle size={8} fill={statusColor} color={statusColor} />
              <Text style={[styles.statusText, { color: statusColor }]}>
                {item.status}
              </Text>
            </View>
          </View>
          {item.ipAddress && (
            <Text style={styles.ipAddress}>{item.ipAddress}</Text>
          )}
          {item.lastSeen && item.status !== 'online' && (
            <Text style={styles.lastSeen}>
              Last seen {formatLastSeen(item.lastSeen)}
            </Text>
          )}
        </View>
        <TouchableOpacity
          style={styles.chatButton}
          onPress={() => handleStartChat(item)}
        >
          <MessageCircle size={20} color="#3b82f6" />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Discover',
          headerStyle: styles.header,
          headerTitleStyle: styles.headerTitle,
        }}
      />

      <View style={styles.scanSection}>
        <View style={styles.scanInfo}>
          <Wifi size={24} color="#3b82f6" />
          <View style={styles.scanText}>
            <Text style={styles.scanTitle}>Scanning Network</Text>
            <Text style={styles.scanSubtitle}>
              {devices.length} devices found on this WiFi
            </Text>
          </View>
        </View>
        <TouchableOpacity
          style={[styles.scanButton, isScanning && styles.scanButtonDisabled]}
          onPress={startScanning}
          disabled={isScanning}
        >
          {isScanning ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.scanButtonText}>Scan</Text>
          )}
        </TouchableOpacity>
      </View>

      <FlatList
        data={devices}
        renderItem={renderDevice}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

function formatLastSeen(date: Date): string {
  const minutes = Math.floor((Date.now() - date.getTime()) / 1000 / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600' as const,
  },
  scanSection: {
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  scanInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  scanText: {
    flex: 1,
  },
  scanTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#1e293b',
    marginBottom: 2,
  },
  scanSubtitle: {
    fontSize: 13,
    color: '#64748b',
  },
  scanButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    minWidth: 70,
    alignItems: 'center',
  },
  scanButtonDisabled: {
    backgroundColor: '#94a3b8',
  },
  scanButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600' as const,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  deviceCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  deviceInfo: {
    flex: 1,
  },
  deviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#1e293b',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500' as const,
    textTransform: 'capitalize' as const,
  },
  ipAddress: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
  },
  lastSeen: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 4,
  },
  chatButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#eff6ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
});
