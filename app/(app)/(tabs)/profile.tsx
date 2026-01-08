import { useAuthStore } from "@/src/application/store/auth-store";
import { useAuth } from "@/src/features/auth/hooks/useAuth";
import { EventCard } from "@/src/features/events/components/EventCard";
import { useEvents } from "@/src/features/events/hooks/useEvents";
import { getUserById } from "@/src/features/users/services/user-service";
import { Button, EmptyState } from "@/src/shared/components";
import {
  getEventsByOrganizer,
  getEventsUserIsParticipating,
} from "@/src/shared/utils/helpers/event-helpers";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const router = useRouter();
  const currentUser = useAuthStore((state) => state.currentUser);
  const { events, refreshEvents } = useEvents();
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState<"created" | "joined">("created");

  useEffect(() => {
    refreshEvents();
  }, [refreshEvents]);

  const createdEvents = currentUser
    ? getEventsByOrganizer(events, currentUser.id)
    : [];
  const joinedEvents = currentUser
    ? getEventsUserIsParticipating(events, currentUser.id)
    : [];

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          logout();
          router.replace("/(auth)/login" as any);
        },
      },
    ]);
  };

  const handleEventPress = (eventId: string) => {
    router.push(`/(app)/events/${eventId}` as any);
  };

  const getOrganizerName = (organizerId: string) => {
    const organizer = getUserById(organizerId);
    return organizer?.name || "Unknown";
  };

  const renderEventsList = (eventsList: typeof events) => {
    if (eventsList.length === 0) {
      return (
        <EmptyState
          title={
            activeTab === "created"
              ? "No events created yet"
              : "No events joined yet"
          }
          description={
            activeTab === "created"
              ? "Create your first event to get started!"
              : "Join events from the home screen!"
          }
          action={
            activeTab === "created" ? (
              <Button
                onPress={() => router.push("/(app)/events/create" as any)}
                variant="primary"
              >
                Create Event
              </Button>
            ) : (
              <Button
                onPress={() => router.push("/(app)/(tabs)/" as any)}
                variant="primary"
              >
                Browse Events
              </Button>
            )
          }
        />
      );
    }

    return (
      <FlatList
        data={eventsList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="px-4">
            <EventCard
              event={item}
              organizerName={getOrganizerName(item.organizerId)}
              onPress={() => handleEventPress(item.id)}
            />
          </View>
        )}
        contentContainerClassName="py-4"
        showsVerticalScrollIndicator={false}
      />
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-gray-900" edges={["top"]}>
      <View className="px-4 pt-4 pb-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-2xl font-bold text-gray-900 dark:text-white">
            Profile
          </Text>
          <Button onPress={handleLogout} variant="outline" size="sm">
            Logout
          </Button>
        </View>

        <View className="items-center mb-4">
          <View
            className="w-20 h-20 bg-blue-600 items-center justify-center mb-2"
            style={{
              borderRadius: 40,
              overflow: "hidden",
            }}
          >
            <Text className="text-white font-bold text-3xl">
              {currentUser?.name.charAt(0).toUpperCase() || "U"}
            </Text>
          </View>
          <Text className="text-xl font-semibold text-gray-900 dark:text-white">
            {currentUser?.name || "Unknown"}
          </Text>
        </View>

        <View className="flex-row border-b border-gray-200 dark:border-gray-700">
          <TouchableOpacity
            onPress={() => setActiveTab("created")}
            className={`flex-1 py-3 items-center border-b-2 ${
              activeTab === "created" ? "border-blue-600" : "border-transparent"
            }`}
          >
            <Text
              className={`font-semibold ${
                activeTab === "created"
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-400"
              }`}
            >
              Created ({createdEvents.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab("joined")}
            className={`flex-1 py-3 items-center border-b-2 ${
              activeTab === "joined" ? "border-blue-600" : "border-transparent"
            }`}
          >
            <Text
              className={`font-semibold ${
                activeTab === "joined"
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-400"
              }`}
            >
              Joined ({joinedEvents.length})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {activeTab === "created"
        ? renderEventsList(createdEvents)
        : renderEventsList(joinedEvents)}
    </SafeAreaView>
  );
}
