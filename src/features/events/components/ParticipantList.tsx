

import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { Event } from '@/src/shared/types';
import { getUserById } from '@/src/features/users/services/user-service';
import { Card } from '@/src/shared/components';

interface ParticipantListProps {
  event: Event;
}

export function ParticipantList({ event }: ParticipantListProps) {
  const participants = event.participants.map((userId) => {
    const user = getUserById(userId);
    return { id: userId, name: user?.name || 'Unknown' };
  });

  if (participants.length === 0) {
    return (
      <View className="mb-4">
        <Text className="text-sm text-gray-500 dark:text-gray-400">
          No participants yet
        </Text>
      </View>
    );
  }

  return (
    <View className="mb-4">
      <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        Participants ({participants.length}/{event.maxPlayers})
      </Text>
      <FlatList
        data={participants}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card variant="outlined" className="mb-2">
            <View className="p-3">
              <Text className="text-base text-gray-900 dark:text-white">
                {item.name}
              </Text>
            </View>
          </Card>
        )}
        scrollEnabled={false}
      />
    </View>
  );
}
