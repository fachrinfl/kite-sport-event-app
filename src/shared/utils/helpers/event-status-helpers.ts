

import { Event } from '@/src/shared/types';
import { hasEventStarted, isEventFull, hasEventCapacity } from '@/src/features/events/services/event-service';

export function isEventFullHelper(event: Event): boolean {
  return isEventFull(event);
}

export function hasEventStartedHelper(event: Event): boolean {
  return hasEventStarted(event);
}

export function hasEventCapacityHelper(event: Event): boolean {
  return hasEventCapacity(event);
}

export function getEventStatusText(event: Event): string {
  if (isEventFull(event)) {
    return 'Full';
  }
  if (hasEventStarted(event)) {
    return 'Started';
  }
  return 'Upcoming';
}

export function getParticipantCountText(event: Event): string {
  return `${event.participants.length}/${event.maxPlayers}`;
}
