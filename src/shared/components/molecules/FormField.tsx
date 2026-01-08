

import React from 'react';
import { View, Text } from 'react-native';

interface FormFieldProps {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  children: React.ReactNode;
}

export function FormField({ label, error, helperText, required, children }: FormFieldProps) {
  return (
    <View className="w-full mb-4">
      {label && (
        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {label}
          {required && <Text className="text-red-500"> *</Text>}
        </Text>
      )}
      {children}
      {error && (
        <Text className="text-sm text-red-600 dark:text-red-400 mt-1">{error}</Text>
      )}
      {helperText && !error && (
        <Text className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {helperText}
        </Text>
      )}
    </View>
  );
}
