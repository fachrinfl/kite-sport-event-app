import { useAuthStore } from "@/src/application/store/auth-store";
import { ParticipantList } from "@/src/features/events/components";
import { useEvents } from "@/src/features/events/hooks/useEvents";
import {
  addParticipantToEvent,
  getEventById,
  hasEventStarted,
  isEventFull,
} from "@/src/features/events/services/event-service";
import { JoinRequestList } from "@/src/features/join-requests/components/JoinRequestList";
import { useJoinRequests } from "@/src/features/join-requests/hooks/useJoinRequests";
import { expirePendingRequestsForEvent } from "@/src/features/join-requests/services/join-request-service";
import {
  addJoinedEventToUser,
  getUserById,
} from "@/src/features/users/services/user-service";
import { Button, Card } from "@/src/shared/components";
import { formatEventTimeRange } from "@/src/shared/utils/formatting/date-utils";
import { getParticipantCountText } from "@/src/shared/utils/helpers/event-status-helpers";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  useColorScheme,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const currentUser = useAuthStore((state) => state.currentUser);
  const { refreshEvents } = useEvents();
  const {
    getRequestsByEventId,
    createJoinRequest,
    cancelJoinRequest,
    acceptJoinRequest,
    rejectJoinRequest,
    refreshJoinRequests,
  } = useJoinRequests();

  const [event, setEvent] = useState(getEventById(id!));
  const [joinRequests, setJoinRequests] = useState(getRequestsByEventId(id!));
  const [userJoinRequest, setUserJoinRequest] = useState(
    joinRequests.find((req) => req.userId === currentUser?.id)
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      const currentEvent = getEventById(id);
      if (currentEvent && hasEventStarted(currentEvent)) {
        expirePendingRequestsForEvent(id);
      }

      refreshEvents();
      refreshJoinRequests();

      const updatedEvent = getEventById(id);
      const updatedRequests = getRequestsByEventId(id);
      const userRequest = updatedRequests.find(
        (req) => req.userId === currentUser?.id
      );

      setEvent(updatedEvent);
      setJoinRequests(updatedRequests);
      setUserJoinRequest(userRequest);
    }
  }, [
    id,
    currentUser,
    refreshEvents,
    refreshJoinRequests,
    getRequestsByEventId,
  ]);

  if (!event) {
    return (
      <SafeAreaView
        className="flex-1 bg-white dark:bg-gray-900"
        edges={["top"]}
      >
        <View className="px-4 pt-4 pb-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 flex-row items-center">
          <TouchableOpacity onPress={() => router.back()} className="mr-4">
            <Ionicons
              name="close"
              size={28}
              color={colorScheme === "dark" ? "#ffffff" : "#374151"}
            />
          </TouchableOpacity>
          <View className="flex-1">
            <Text className="text-xl font-bold text-gray-900 dark:text-white">
              Event Details
            </Text>
          </View>
        </View>
        <View className="flex-1 items-center justify-center p-4">
          <Text className="text-lg text-gray-600 dark:text-gray-400 mb-4">
            Event not found
          </Text>
          <Button onPress={() => router.back()} variant="primary">
            Go Back
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  const organizer = getUserById(event.organizerId);
  const isOrganizer = currentUser?.id === event.organizerId;
  const eventStarted = hasEventStarted(event);
  const eventFull = isEventFull(event);

  const handleJoinRequest = async () => {
    if (!currentUser) return;

    setLoading(true);
    const result = createJoinRequest(event.id, currentUser.id);

    if (result.success) {
      refreshJoinRequests();
      const updatedRequests = getRequestsByEventId(event.id);
      setJoinRequests(updatedRequests);
      setUserJoinRequest(
        updatedRequests.find((req) => req.userId === currentUser.id)
      );
      Alert.alert("Success", "Join request sent!");
    } else {
      Alert.alert("Error", result.error || "Failed to send join request");
    }
    setLoading(false);
  };

  const handleCancelRequest = async () => {
    if (!userJoinRequest) return;

    setLoading(true);
    const result = cancelJoinRequest(userJoinRequest.id);

    if (result.success) {
      refreshJoinRequests();
      const updatedRequests = getRequestsByEventId(event.id);
      setJoinRequests(updatedRequests);
      setUserJoinRequest(undefined);
      Alert.alert("Success", "Join request cancelled");
    } else {
      Alert.alert("Error", result.error || "Failed to cancel request");
    }
    setLoading(false);
  };

  const handleAcceptRequest = async (requestId: string) => {
    setLoading(true);
    const result = acceptJoinRequest(requestId);

    if (result.success) {
      const request = joinRequests.find((r) => r.id === requestId);
      if (request) {
        addParticipantToEvent(event.id, request.userId);
        addJoinedEventToUser(request.userId, event.id);
      }

      refreshEvents();
      refreshJoinRequests();
      const updatedEvent = getEventById(event.id);
      const updatedRequests = getRequestsByEventId(event.id);
      setEvent(updatedEvent);
      setJoinRequests(updatedRequests);
      Alert.alert("Success", "Join request accepted!");
    } else {
      Alert.alert("Error", result.error || "Failed to accept request");
    }
    setLoading(false);
  };

  const handleRejectRequest = async (requestId: string) => {
    setLoading(true);
    const result = rejectJoinRequest(requestId);

    if (result.success) {
      refreshJoinRequests();
      const updatedRequests = getRequestsByEventId(event.id);
      setJoinRequests(updatedRequests);
      Alert.alert("Success", "Join request rejected");
    } else {
      Alert.alert("Error", result.error || "Failed to reject request");
    }
    setLoading(false);
  };

  const renderUserStatus = () => {
    if (isOrganizer) {
      return (
        <Card variant="outlined" className="mb-4">
          <View className="p-4">
            <Text className="text-base font-semibold text-gray-900 dark:text-white">
              You are the organizer of this event.
            </Text>
          </View>
        </Card>
      );
    }

    if (!userJoinRequest) {
      if (eventStarted) {
        return (
          <Card variant="outlined" className="mb-4">
            <View className="p-4">
              <Text className="text-base text-gray-600 dark:text-gray-400">
                Game already started
              </Text>
            </View>
          </Card>
        );
      }
      if (eventFull) {
        return (
          <Card variant="outlined" className="mb-4">
            <View className="p-4">
              <Text className="text-base text-gray-600 dark:text-gray-400">
                Event is full
              </Text>
            </View>
          </Card>
        );
      }
      return (
        <Button
          onPress={handleJoinRequest}
          loading={loading}
          fullWidth
          className="mb-4"
        >
          Request to Join
        </Button>
      );
    }

    switch (userJoinRequest.status) {
      case "pending":
        return (
          <Card variant="outlined" className="mb-4">
            <View className="p-4">
              <Text className="text-base text-gray-600 dark:text-gray-400 mb-2">
                Your request is pending approval
              </Text>
              {!eventStarted && (
                <Button
                  onPress={handleCancelRequest}
                  variant="outline"
                  loading={loading}
                  fullWidth
                >
                  Cancel Request
                </Button>
              )}
            </View>
          </Card>
        );
      case "accepted":
        return (
          <Card variant="outlined" className="mb-4">
            <View className="p-4">
              <Text className="text-base font-semibold text-green-600 dark:text-green-400">
                You are joining this game
              </Text>
            </View>
          </Card>
        );
      case "rejected":
        return (
          <Card variant="outlined" className="mb-4">
            <View className="p-4">
              <Text className="text-base text-gray-600 dark:text-gray-400">
                Your request was rejected
              </Text>
            </View>
          </Card>
        );
      case "expired":
        return (
          <Card variant="outlined" className="mb-4">
            <View className="p-4">
              <Text className="text-base text-gray-600 dark:text-gray-400">
                Your join request expired when the game started
              </Text>
            </View>
          </Card>
        );
      case "cancelled":
        return (
          <Card variant="outlined" className="mb-4">
            <View className="p-4">
              <Text className="text-base text-gray-600 dark:text-gray-400">
                You cancelled your join request
              </Text>
            </View>
          </Card>
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-gray-900" edges={["top"]}>
      <View className="px-4 pt-4 pb-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons
            name="close"
            size={28}
            color={colorScheme === "dark" ? "#ffffff" : "#374151"}
          />
        </TouchableOpacity>
        <View className="flex-1">
          <Text className="text-xl font-bold text-gray-900 dark:text-white">
            Event Details
          </Text>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="p-4">
          <Card variant="elevated" className="mb-4">
            <View className="p-4">
              <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {event.title}
              </Text>
              <Text className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                {event.sportType}
              </Text>

              <View className="mb-2">
                <Text className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Location
                </Text>
                <Text className="text-base text-gray-900 dark:text-white">
                  {event.location}
                </Text>
              </View>

              <View className="mb-2">
                <Text className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Time
                </Text>
                <Text className="text-base text-gray-900 dark:text-white">
                  {formatEventTimeRange(event.startTime, event.endTime)}
                </Text>
              </View>

              {event.description && (
                <View className="mb-2">
                  <Text className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Description
                  </Text>
                  <Text className="text-base text-gray-900 dark:text-white">
                    {event.description}
                  </Text>
                </View>
              )}

              <View className="mb-2">
                <Text className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Organizer
                </Text>
                <Text className="text-base text-gray-900 dark:text-white">
                  {organizer?.name || "Unknown"}
                </Text>
              </View>

              <View>
                <Text className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Players
                </Text>
                <Text className="text-base text-gray-900 dark:text-white">
                  {getParticipantCountText(event)}
                </Text>
              </View>
            </View>
          </Card>

          <ParticipantList event={event} />

          {isOrganizer && (
            <JoinRequestList
              requests={joinRequests}
              onAccept={handleAcceptRequest}
              onReject={handleRejectRequest}
            />
          )}

          {renderUserStatus()}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
