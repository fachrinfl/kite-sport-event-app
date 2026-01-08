

import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { JoinRequest } from '@/src/shared/types';
import { getUserById } from '@/src/features/users/services/user-service';
import { Button, Card } from '@/src/shared/components';
import { formatDateTime } from '@/src/shared/utils/formatting/date-utils';

interface JoinRequestListProps {
  requests: JoinRequest[];
  onAccept: (requestId: string) => void;
  onReject: (requestId: string) => void;
}

export function JoinRequestList({ requests, onAccept, onReject }: JoinRequestListProps) {
  const pendingRequests = requests.filter((req) => req.status === 'pending');

  if (pendingRequests.length === 0) {
    return (
      <View className="mb-4">
        <Text className="text-sm text-gray-500 dark:text-gray-400">
          No pending requests
        </Text>
      </View>
    );
  }

  return (
    <View className="mb-4">
      <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        Pending Join Requests ({pendingRequests.length})
      </Text>
      <FlatList
        data={pendingRequests}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const user = getUserById(item.userId);
          return (
            <Card variant="outlined" className="mb-2">
              <View className="p-3">
                <View className="flex-row justify-between items-start mb-2">
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-gray-900 dark:text-white">
                      {user?.name || 'Unknown'}
                    </Text>
                    <Text className="text-sm text-gray-600 dark:text-gray-400">
                      Requested: {formatDateTime(item.createdAt)}
                    </Text>
                  </View>
                </View>
                <View className="flex-row gap-2 mt-2">
                  <Button
                    onPress={() => onAccept(item.id)}
                    variant="primary"
                    size="sm"
                    className="flex-1"
                  >
                    Accept
                  </Button>
                  <Button
                    onPress={() => onReject(item.id)}
                    variant="outline"
                    size="sm"
                    className="flex-1"
                  >
                    Reject
                  </Button>
                </View>
              </View>
            </Card>
          );
        }}
        scrollEnabled={false}
      />
    </View>
  );
}
