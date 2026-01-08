

import React, { useState } from 'react';
import { Platform, TouchableOpacity, Text, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { formatTime } from '@/src/shared/utils/formatting/date-utils';

interface TimePickerProps {
  value?: Date;
  onChange: (date: Date) => void;
  label?: string;
  error?: string;
}

export function TimePicker({ value, onChange, label, error }: TimePickerProps) {
  const [show, setShow] = useState(false);
  const [internalTime, setInternalTime] = useState(value || new Date());

  const handleChange = (event: any, selectedTime?: Date) => {
    setShow(Platform.OS === 'ios');
    if (selectedTime) {
      setInternalTime(selectedTime);
      onChange(selectedTime);
    }
  };

  const displayValue = value ? formatTime(value.toISOString()) : 'Select time';

  return (
    <View className="w-full">
      {label && (
        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {label}
        </Text>
      )}
      <TouchableOpacity
        className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-800 ${
          error
            ? 'border-red-500'
            : 'border-gray-300 dark:border-gray-600'
        }`}
        onPress={() => setShow(true)}
      >
        <Text
          className={`text-base ${
            value
              ? 'text-gray-900 dark:text-white'
              : 'text-gray-400 dark:text-gray-500'
          }`}
        >
          {displayValue}
        </Text>
      </TouchableOpacity>
      {error && (
        <Text className="text-sm text-red-600 dark:text-red-400 mt-1">{error}</Text>
      )}
      {show && (
        <DateTimePicker
          value={internalTime}
          mode="time"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleChange}
          is24Hour={false}
        />
      )}
    </View>
  );
}
