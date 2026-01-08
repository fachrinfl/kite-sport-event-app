import { storageService } from "@/src/application/services/storage-service";
import { Event, EventStatus } from "@/src/shared/types";

const EVENTS_STORAGE_KEY = "events";

export function getAllEvents(): Event[] {
  const events = storageService.getObject<Event[]>(EVENTS_STORAGE_KEY);
  return events ? [...events] : [];
}

export function getEventById(eventId: string): Event | undefined {
  const events = getAllEvents();
  return events.find((event) => event.id === eventId);
}

export function getEventsByOrganizerId(organizerId: string): Event[] {
  const events = getAllEvents();
  return events.filter((event) => event.organizerId === organizerId);
}

export function getUpcomingEvents(): Event[] {
  const now = new Date().toISOString();
  const events = getAllEvents();
  return events
    .filter((event) => event.startTime > now)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));
}

export function calculateEventStatus(event: Event): EventStatus {
  const now = new Date().toISOString();

  if (event.startTime > now) {
    return "upcoming";
  }

  if (event.endTime && event.endTime < now) {
    return "finished";
  }

  return "ongoing";
}

export function createEvent(
  event: Omit<Event, "id" | "createdAt" | "status">
): Event {
  const events = getAllEvents();
  const now = new Date().toISOString();
  if (event.startTime <= now) {
    throw new Error("Start time must be in the future");
  }

  if (event.maxPlayers < 1) {
    throw new Error("Max players must be at least 1");
  }

  const newEvent: Event = {
    ...event,
    id: `event-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
    status: calculateEventStatus(event as Event),
    participants: event.participants || [],
  };

  events.push(newEvent);
  storageService.setObject(EVENTS_STORAGE_KEY, events);

  return newEvent;
}

export function updateEvent(eventId: string, updates: Partial<Event>): Event {
  const events = getAllEvents();
  const eventIndex = events.findIndex((event) => event.id === eventId);

  if (eventIndex === -1) {
    throw new Error("Event not found");
  }

  if (updates.startTime) {
    const now = new Date().toISOString();
    if (updates.startTime <= now) {
      throw new Error("Start time must be in the future");
    }
  }

  if (updates.maxPlayers !== undefined && updates.maxPlayers < 1) {
    throw new Error("Max players must be at least 1");
  }

  const updatedEvent = { ...events[eventIndex], ...updates };

  if (updates.startTime || updates.endTime) {
    updatedEvent.status = calculateEventStatus(updatedEvent);
  }

  events[eventIndex] = updatedEvent;
  storageService.setObject(EVENTS_STORAGE_KEY, events);

  return updatedEvent;
}

export function deleteEvent(eventId: string): void {
  const events = getAllEvents();
  const filteredEvents = events.filter((event) => event.id !== eventId);
  storageService.setObject(EVENTS_STORAGE_KEY, filteredEvents);
}

export function addParticipantToEvent(eventId: string, userId: string): void {
  const event = getEventById(eventId);
  if (!event) {
    throw new Error("Event not found");
  }

  if (event.participants.includes(userId)) {
    return;
  }

  if (event.participants.length >= event.maxPlayers) {
    throw new Error("Event is full");
  }

  event.participants.push(userId);
  updateEvent(eventId, { participants: event.participants });
}

export function removeParticipantFromEvent(
  eventId: string,
  userId: string
): void {
  const event = getEventById(eventId);
  if (!event) {
    throw new Error("Event not found");
  }

  event.participants = event.participants.filter((id) => id !== userId);
  updateEvent(eventId, { participants: event.participants });
}

export function isEventFull(event: Event): boolean {
  return event.participants.length >= event.maxPlayers;
}

export function hasEventStarted(event: Event): boolean {
  const now = new Date().toISOString();
  return event.startTime <= now;
}

export function hasEventCapacity(event: Event): boolean {
  return event.participants.length < event.maxPlayers;
}
