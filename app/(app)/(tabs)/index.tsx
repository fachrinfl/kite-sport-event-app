import { EventCard } from "@/src/features/events/components/EventCard";
import { useEvents } from "@/src/features/events/hooks/useEvents";
import { getUserById } from "@/src/features/users/services/user-service";
import { Button, EmptyState, Input } from "@/src/shared/components";
import {
  filterUpcomingEvents,
  searchEvents,
} from "@/src/shared/utils/helpers/event-helpers";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  FlatList,
  RefreshControl,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { upcomingEvents, refreshEvents } = useEvents();
  const [searchQuery, setSearchQuery] = useState("");
  const [displayedEvents, setDisplayedEvents] = useState(upcomingEvents);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    refreshEvents();
  }, [refreshEvents]);

  useFocusEffect(
    useCallback(() => {
      refreshEvents();
    }, [refreshEvents])
  );

  useEffect(() => {
    let filtered = filterUpcomingEvents(upcomingEvents);

    if (searchQuery.trim()) {
      filtered = searchEvents(filtered, searchQuery);
    }

    setDisplayedEvents(filtered);
  }, [upcomingEvents, searchQuery]);

  const handleEventPress = (eventId: string) => {
    router.push(`/(app)/events/${eventId}` as any);
  };

  const handleCreateEvent = () => {
    router.push("/(app)/events/create" as any);
  };

  const getOrganizerName = (organizerId: string) => {
    const organizer = getUserById(organizerId);
    return organizer?.name || "Unknown";
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    refreshEvents();
    setRefreshing(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-gray-900" edges={["top"]}>
      <View className="px-4 pt-4 pb-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-2xl font-bold text-gray-900 dark:text-white">
            Kite Sports Events
          </Text>
        </View>
        <Input
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search events..."
          className="mb-2"
        />
      </View>

      {displayedEvents.length === 0 ? (
        <EmptyState
          title="No upcoming events yet"
          description="Create your own event to get started!"
          action={
            <Button onPress={handleCreateEvent} variant="primary">
              Create Event
            </Button>
          }
        />
      ) : (
        <FlatList
          data={displayedEvents}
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
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor="#3B82F6"
            />
          }
        />
      )}
      <TouchableOpacity
        onPress={handleCreateEvent}
        className="absolute w-14 h-14 bg-blue-600 rounded-full items-center justify-center shadow-lg"
        style={{
          elevation: 5,
          bottom: insets.bottom + 24,
          right: 24,
        }}
      >
        <Ionicons name="add" size={28} color="#ffffff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
