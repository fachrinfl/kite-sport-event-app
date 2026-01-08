import { useAuthStore } from "@/src/application/store/auth-store";
import { useEvents } from "@/src/features/events/hooks/useEvents";
import {
  createEventSchema,
  type CreateEventFormData,
} from "@/src/features/events/schemas/create-event-schema";
import { Button, DatePicker, FormField, Input } from "@/src/shared/components";
import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const SPORT_TYPES = [
  "Basketball",
  "Football",
  "Soccer",
  "Tennis",
  "Volleyball",
  "Badminton",
  "Swimming",
  "Running",
  "Cycling",
  "Other",
];

export default function CreateEventScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const { createEvent } = useEvents();
  const currentUser = useAuthStore((state) => state.currentUser);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<CreateEventFormData>({
    resolver: zodResolver(createEventSchema),
    defaultValues: {
      title: "",
      sportType: "",
      location: "",
      description: "",
      maxPlayers: "10",
      startDate: null,
      startTime: null,
      endDate: null,
      endTime: null,
    },
  });

  const startDate = watch("startDate");
  const sportType = watch("sportType");

  const onSubmit = async (data: CreateEventFormData) => {
    const combinedStartDate = new Date(data.startDate);
    const combinedStartTime = new Date(data.startTime);
    combinedStartDate.setHours(combinedStartTime.getHours());
    combinedStartDate.setMinutes(combinedStartTime.getMinutes());
    combinedStartDate.setSeconds(0);
    combinedStartDate.setMilliseconds(0);

    const startTimeISO = combinedStartDate.toISOString();

    let endTimeISO: string | undefined;
    if (
      data.endDate &&
      data.endTime &&
      data.endDate !== null &&
      data.endTime !== null
    ) {
      const combinedEndDate = new Date(data.endDate);
      const combinedEndTime = new Date(data.endTime);
      combinedEndDate.setHours(combinedEndTime.getHours());
      combinedEndDate.setMinutes(combinedEndTime.getMinutes());
      combinedEndDate.setSeconds(0);
      combinedEndDate.setMilliseconds(0);
      endTimeISO = combinedEndDate.toISOString();
    }

    const result = createEvent({
      title: data.title,
      sportType: data.sportType,
      location: data.location,
      description: data.description || undefined,
      startTime: startTimeISO,
      endTime: endTimeISO,
      maxPlayers: Number(data.maxPlayers),
      organizerId: currentUser!.id,
      participants: [],
    });

    if (result.success) {
      router.back();
    } else {
      setError("root", {
        message: result.error || "Failed to create event",
      });
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-gray-900" edges={["top"]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <View className="px-4 pt-4 pb-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 flex-row items-center">
          <TouchableOpacity onPress={() => router.back()} className="mr-4">
            <Ionicons
              name="arrow-back"
              size={24}
              color={colorScheme === "dark" ? "#ffffff" : "#374151"}
            />
          </TouchableOpacity>
          <View className="flex-1">
            <Text className="text-2xl font-bold text-gray-900 dark:text-white">
              Create Event
            </Text>
          </View>
        </View>

        <ScrollView
          contentContainerClassName="p-4"
          contentContainerStyle={{
            paddingBottom: 100,
          }}
          keyboardShouldPersistTaps="handled"
        >
          {errors.root && (
            <View className="mb-4 p-3 bg-red-100 dark:bg-red-900 rounded-lg">
              <Text className="text-red-700 dark:text-red-300 text-sm">
                {errors.root.message}
              </Text>
            </View>
          )}

          <FormField label="Event Title" error={errors.title?.message} required>
            <Controller
              control={control}
              name="title"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholder="e.g., Basketball Game"
                />
              )}
            />
          </FormField>

          <FormField
            label="Sport Type"
            error={errors.sportType?.message}
            required
          >
            <View className="flex-row flex-wrap gap-2">
              {SPORT_TYPES.map((type) => (
                <TouchableOpacity
                  key={type}
                  onPress={() => setValue("sportType", type)}
                  className={`px-4 py-2 rounded-lg border ${
                    sportType === type
                      ? "bg-blue-600 border-blue-600"
                      : "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  }`}
                >
                  <Text
                    className={`font-medium ${
                      sportType === type
                        ? "text-white"
                        : "text-gray-900 dark:text-white"
                    }`}
                  >
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <Controller
              control={control}
              name="sportType"
              render={({ field }) => null}
            />
          </FormField>

          <FormField label="Location" error={errors.location?.message} required>
            <Controller
              control={control}
              name="location"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholder="e.g., Sports Center"
                />
              )}
            />
          </FormField>

          <FormField
            label="Start Date"
            error={errors.startDate?.message}
            required
          >
            <Controller
              control={control}
              name="startDate"
              render={({ field: { onChange, value } }) => (
                <DatePicker
                  value={value}
                  onChange={onChange}
                  mode="date"
                  minimumDate={new Date()}
                />
              )}
            />
          </FormField>

          <FormField
            label="Start Time"
            error={errors.startTime?.message}
            required
          >
            <Controller
              control={control}
              name="startTime"
              render={({ field: { onChange, value } }) => (
                <DatePicker value={value} onChange={onChange} mode="time" />
              )}
            />
          </FormField>

          <FormField label="End Date (Optional)">
            <Controller
              control={control}
              name="endDate"
              render={({ field: { onChange, value } }) => (
                <DatePicker
                  value={value || undefined}
                  onChange={onChange}
                  mode="date"
                  minimumDate={startDate}
                />
              )}
            />
          </FormField>

          <FormField label="End Time (Optional)">
            <Controller
              control={control}
              name="endTime"
              render={({ field: { onChange, value } }) => (
                <DatePicker
                  value={value || undefined}
                  onChange={onChange}
                  mode="time"
                />
              )}
            />
          </FormField>

          <FormField
            label="Max Players"
            error={errors.maxPlayers?.message}
            required
          >
            <Controller
              control={control}
              name="maxPlayers"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholder="10"
                  keyboardType="numeric"
                />
              )}
            />
          </FormField>

          <FormField label="Description (Optional)">
            <Controller
              control={control}
              name="description"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  value={value || ""}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholder="Add a description for your event..."
                  multiline
                  numberOfLines={4}
                  className="h-24"
                />
              )}
            />
          </FormField>
        </ScrollView>

        <View
          className="px-4 pt-4 pb-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700"
          style={{
            paddingBottom: Math.max(insets.bottom, 16),
          }}
        >
          <View className="flex-row gap-3">
            <Button
              onPress={() => router.back()}
              variant="outline"
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onPress={handleSubmit(onSubmit)}
              loading={isSubmitting}
              className="flex-1"
            >
              Create Event
            </Button>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
