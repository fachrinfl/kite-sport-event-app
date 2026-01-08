import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Button, Input, FormField } from "@/src/shared/components";
import { useAuth } from "../hooks/useAuth";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterFormData } from "../schemas/register-schema";

export function RegisterForm() {
  const router = useRouter();
  const { register } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    const result = register(data.name, data.email, data.password, data.confirmPassword);

    if (result.success) {
      router.replace("/(app)/(tabs)" as any);
    } else {
      setError("root", {
        message: result.error || "Registration failed",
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

      <FormField label="Name" error={errors.name?.message} required>
        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Enter your name"
              autoCapitalize="words"
              autoCorrect={false}
            />
          )}
        />
      </FormField>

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

      <FormField
        label="Confirm Password"
        error={errors.confirmPassword?.message}
      >
        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value || ""}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Confirm your password"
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
        Register
      </Button>

      <View className="mt-4 flex-row justify-center">
        <Text className="text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
        </Text>
        <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
          <Text className="text-blue-600 dark:text-blue-400 font-semibold">
            Login
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
