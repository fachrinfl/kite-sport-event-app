

import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import type { ViewProps, TouchableOpacityProps } from 'react-native';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'outlined';
}

export function Card({ children, onPress, variant = 'default', className = '', ...props }: CardProps) {
  const baseClasses = 'rounded-lg bg-white dark:bg-gray-800';

  const variantClasses = {
    default: 'border border-gray-200 dark:border-gray-700',
    elevated: 'shadow-lg border border-gray-200 dark:border-gray-700',
    outlined: 'border-2 border-gray-300 dark:border-gray-600',
  };

  const Component = onPress ? TouchableOpacity : View;

  return (
    <Component
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      {...props}
    >
      {children}
    </Component>
  );
}
