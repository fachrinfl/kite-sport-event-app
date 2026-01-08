

import React from 'react';
import { View, Text, TouchableOpacity, useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Event } from '@/src/shared/types';
import { Card } from '@/src/shared/components';
import { formatDateTime, formatSmartDate } from '@/src/shared/utils/formatting/date-utils';
import { getParticipantCountText } from '@/src/shared/utils/helpers/event-status-helpers';

interface EventCardProps {
  event: Event;
  onPress?: () => void;
  organizerName?: string;
}

export function EventCard({ event, onPress, organizerName }: EventCardProps) {
  const colorScheme = useColorScheme();
  const iconColor = colorScheme === 'dark' ? '#9CA3AF' : '#6B7280';
  const participantCount = getParticipantCountText(event);
  const isFull = event.participants.length >= event.maxPlayers;

  return (
    <Card onPress={onPress} variant="elevated" className="mb-4">
      <View className="p-4">
        <View className="flex-row justify-between items-start mb-2">
          <View className="flex-1 mr-2">
            <Text className="text-lg font-bold text-gray-900 dark:text-white mb-1">
              {event.title}
            </Text>
            <Text className="text-sm text-gray-600 dark:text-gray-400">
              {event.sportType}
            </Text>
          </View>
          {isFull && (
            <View className="px-2 py-1 bg-red-100 dark:bg-red-900 rounded">
              <Text className="text-xs font-semibold text-red-700 dark:text-red-300">
                Full
              </Text>
            </View>
          )}
        </View>

        <View className="mb-2 flex-row items-center">
          <Ionicons name="location" size={16} color={iconColor} />
          <Text className="text-sm text-gray-600 dark:text-gray-400 ml-2">
            {event.location}
          </Text>
        </View>

        <View className="mb-2 flex-row items-center">
          <Ionicons name="time" size={16} color={iconColor} />
          <Text className="text-sm text-gray-600 dark:text-gray-400 ml-2">
            {formatDateTime(event.startTime)}
          </Text>
        </View>

        <View className="flex-row justify-between items-center mt-2">
          <View className="flex-row items-center">
            <Ionicons name="people" size={16} color={iconColor} />
            <Text className="text-sm text-gray-600 dark:text-gray-400 ml-2">
              {participantCount} players
            </Text>
          </View>
          {organizerName && (
            <Text className="text-sm text-gray-600 dark:text-gray-400">
              Organizer: {organizerName}
            </Text>
          )}
        </View>
      </View>
    </Card>
  );
}
