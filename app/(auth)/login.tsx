import React from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LoginForm } from '@/src/features/auth/components/LoginForm';

export default function LoginScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-gray-900">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          contentContainerClassName="flex-grow justify-center"
          keyboardShouldPersistTaps="handled"
        >
          <View className="w-full px-4">
            <View className="mb-8 items-center">
              <Text className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Kite Sports Events
              </Text>
              <Text className="text-base text-gray-600 dark:text-gray-400">
                Sign in to your account
              </Text>
            </View>
            <LoginForm />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
