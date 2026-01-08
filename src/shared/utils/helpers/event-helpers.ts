

import { Event } from '@/src/shared/types';
import { hasEventStarted, isEventFull, hasEventCapacity } from '@/src/features/events/services/event-service';

export function filterEventsBySportType(events: Event[], sportType: string): Event[] {
  return events.filter((event) => event.sportType.toLowerCase() === sportType.toLowerCase());
}

export function filterEventsByLocation(events: Event[], location: string): Event[] {
  return events.filter((event) =>
    event.location.toLowerCase().includes(location.toLowerCase())
  );
}

export function filterUpcomingEvents(events: Event[]): Event[] {
  const now = new Date().toISOString();
  return events
    .filter((event) => event.startTime > now)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));
}

export function filterOngoingEvents(events: Event[]): Event[] {
  const now = new Date().toISOString();
  return events.filter((event) => {
    const hasStarted = event.startTime <= now;
    const hasEnded = event.endTime ? event.endTime < now : false;
    return hasStarted && !hasEnded;
  });
}

export function filterFinishedEvents(events: Event[]): Event[] {
  const now = new Date().toISOString();
  return events.filter((event) => {
    if (event.endTime) {
      return event.endTime < now;
    }
    return event.startTime < now;
  });
}

export function searchEvents(events: Event[], query: string): Event[] {
  const lowerQuery = query.toLowerCase();
  return events.filter(
    (event) =>
      event.title.toLowerCase().includes(lowerQuery) ||
      event.sportType.toLowerCase().includes(lowerQuery) ||
      event.location.toLowerCase().includes(lowerQuery) ||
      (event.description && event.description.toLowerCase().includes(lowerQuery))
  );
}

export function getEventsByOrganizer(events: Event[], organizerId: string): Event[] {
  return events.filter((event) => event.organizerId === organizerId);
}

export function getEventsUserIsParticipating(events: Event[], userId: string): Event[] {
  return events.filter((event) => event.participants.includes(userId));
}
