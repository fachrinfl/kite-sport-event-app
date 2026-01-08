

import React, { useState } from 'react';
import { Platform, TouchableOpacity, Text, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { formatDate } from '@/src/shared/utils/formatting/date-utils';

interface DatePickerProps {
  value?: Date;
  onChange: (date: Date) => void;
  label?: string;
  error?: string;
  minimumDate?: Date;
  maximumDate?: Date;
  mode?: 'date' | 'time' | 'datetime';
}

export function DatePicker({
  value,
  onChange,
  label,
  error,
  minimumDate,
  maximumDate,
  mode = 'date',
}: DatePickerProps) {
  const [show, setShow] = useState(false);
  const [internalDate, setInternalDate] = useState(value || new Date());

  const handleChange = (event: any, selectedDate?: Date) => {
    setShow(Platform.OS === 'ios');
    if (selectedDate) {
      setInternalDate(selectedDate);
      onChange(selectedDate);
    }
  };

  const displayValue = value ? formatDate(value.toISOString()) : 'Select date';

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
          value={internalDate}
          mode={mode}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleChange}
          minimumDate={minimumDate}
          maximumDate={maximumDate}
        />
      )}
    </View>
  );
}
