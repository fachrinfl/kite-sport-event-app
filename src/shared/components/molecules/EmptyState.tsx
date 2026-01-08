

import React from 'react';
import { View, Text } from 'react-native';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-6 py-12">
      {icon && <View className="mb-4">{icon}</View>}
      <Text className="text-xl font-bold text-gray-900 dark:text-white text-center mb-2">
        {title}
      </Text>
      {description && (
        <Text className="text-base text-gray-600 dark:text-gray-400 text-center mb-6">
          {description}
        </Text>
      )}
      {action && <View>{action}</View>}
    </View>
  );
}
