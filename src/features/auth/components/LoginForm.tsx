import { Button, FormField, Input } from "@/src/shared/components";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Text, TouchableOpacity, View } from "react-native";
import { useAuth } from "../hooks/useAuth";
import { loginSchema, type LoginFormData } from "../schemas/login-schema";

export function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    const result = login(data.email, data.password);

    if (result.success) {
      router.replace("/(app)/(tabs)" as any);
    } else {
      setError("root", {
        message: result.error || "Login failed",
      });
    }
  };

  return (
    <View className="w-full px-6">
      {errors.root && (
        <View className="mb-4 p-3 bg-red-100 dark:bg-red-900 rounded-lg">
          <Text className="text-red-700 dark:text-red-300 text-sm">
            {errors.root.message}
          </Text>
        </View>
      )}

      <FormField label="Email" error={errors.email?.message} required>
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          )}
        />
      </FormField>

      <FormField label="Password" error={errors.password?.message} required>
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Enter your password"
              secureTextEntry
              showPasswordToggle
              autoCapitalize="none"
            />
          )}
        />
      </FormField>

      <Button
        onPress={handleSubmit(onSubmit)}
        loading={isSubmitting}
        fullWidth
        className="mt-6"
      >
        Login
      </Button>

      <View className="mt-4 flex-row justify-center">
        <Text className="text-gray-600 dark:text-gray-400">
          Don&apos;t have an account?{" "}
        </Text>
        <TouchableOpacity onPress={() => router.push("/(auth)/register")}>
          <Text className="text-blue-600 dark:text-blue-400 font-semibold">
            Register
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
