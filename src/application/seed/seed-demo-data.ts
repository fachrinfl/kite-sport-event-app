import { storageService } from "@/src/application/services/storage-service";
import { Event, JoinRequest, User } from "@/src/shared/types";
import { demoEvents, demoJoinRequests, demoUsers } from "./demo-data";

const USERS_STORAGE_KEY = "users";
const EVENTS_STORAGE_KEY = "events";
const JOIN_REQUESTS_STORAGE_KEY = "joinRequests";
const CURRENT_USER_KEY = "currentUser";

export function hasDemoData(): boolean {
  const users = storageService.getObject<User[]>(USERS_STORAGE_KEY);

  if (users && users.length > 0) {
    const hasDemoUser = users.some(
      (u) => u.id.startsWith("user-demo-") && "email" in u && "name" in u
    );
    return hasDemoUser;
  }
  return false;
}

function migrateOldUsers(): void {
  const users = storageService.getObject<any[]>(USERS_STORAGE_KEY) || [];

  const migratedUsers = users.filter((user) => {
    if (user.id && user.id.startsWith("user-demo-")) {
      return "email" in user && "name" in user;
    }
    return true;
  });

  if (migratedUsers.length !== users.length) {
    storageService.setObject(USERS_STORAGE_KEY, migratedUsers);
  }
}

export function seedDemoData(): void {
  migrateOldUsers();

  const existingUsers =
    storageService.getObject<User[]>(USERS_STORAGE_KEY) || [];
  const existingEvents =
    storageService.getObject<Event[]>(EVENTS_STORAGE_KEY) || [];
  const existingRequests =
    storageService.getObject<JoinRequest[]>(JOIN_REQUESTS_STORAGE_KEY) || [];

  const userMap = new Map(existingUsers.map((u) => [u.id, u]));

  demoUsers.forEach((user) => {
    userMap.set(user.id, user);
  });

  const eventMap = new Map(existingEvents.map((e) => [e.id, e]));
  demoEvents.forEach((event) => {
    if (!eventMap.has(event.id)) {
      eventMap.set(event.id, event);
    }
  });

  const requestMap = new Map(existingRequests.map((r) => [r.id, r]));
  demoJoinRequests.forEach((request) => {
    if (!requestMap.has(request.id)) {
      requestMap.set(request.id, request);
    }
  });

  const finalEvents = Array.from(eventMap.values());
  const finalRequests = Array.from(requestMap.values());

  finalRequests.forEach((request) => {
    if (request.status === "accepted") {
      const event = finalEvents.find((e) => e.id === request.eventId);
      if (event && !event.participants.includes(request.userId)) {
        event.participants.push(request.userId);
      }

      const user = Array.from(userMap.values()).find(
        (u) => u.id === request.userId
      );
      if (user && !user.joinedEvents.includes(request.eventId)) {
        user.joinedEvents.push(request.eventId);
      }
    }
  });

  storageService.setObject(USERS_STORAGE_KEY, Array.from(userMap.values()));
  storageService.setObject(EVENTS_STORAGE_KEY, finalEvents);
  storageService.setObject(JOIN_REQUESTS_STORAGE_KEY, finalRequests);
}

export function clearDemoData(): void {
  storageService.setObject(USERS_STORAGE_KEY, []);
  storageService.setObject(EVENTS_STORAGE_KEY, []);
  storageService.setObject(JOIN_REQUESTS_STORAGE_KEY, []);
  storageService.remove(CURRENT_USER_KEY);
}

export function resetToDemoData(): void {
  clearDemoData();
  seedDemoData();
}
