

import { Event, JoinRequest } from '@/src/shared/types';
import { hasEventStarted, isEventFull, hasEventCapacity } from '@/src/features/events/services/event-service';
import { getActiveJoinRequest } from '@/src/features/join-requests/services/join-request-service';

export function validateEventStartTime(startTime: string): string | null {
  const now = new Date().toISOString();
  if (startTime <= now) {
    return 'Start time must be in the future';
  }
  return null;
}

export function validateEventEndTime(startTime: string, endTime?: string): string | null {
  if (endTime && endTime <= startTime) {
    return 'End time must be after start time';
  }
  return null;
}

export function validateMaxPlayers(maxPlayers: number): string | null {
  if (maxPlayers < 1) {
    return 'Max players must be at least 1';
  }
  return null;
}

export function validateCanJoinEvent(
  event: Event,
  userId: string
): { canJoin: boolean; error?: string } {

  if (hasEventStarted(event)) {
    return { canJoin: false, error: 'Game already started' };
  }


  if (isEventFull(event)) {
    return { canJoin: false, error: 'Event is full' };
  }


  const activeRequest = getActiveJoinRequest(event.id, userId);
  if (activeRequest) {
    return { canJoin: false, error: 'You already have an active request for this event' };
  }

  return { canJoin: true };
}

export function validateCanCancelRequest(
  request: JoinRequest,
  event: Event
): { canCancel: boolean; error?: string } {

  if (request.status !== 'pending') {
    return { canCancel: false, error: 'Only pending requests can be cancelled' };
  }


  if (hasEventStarted(event)) {
    return { canCancel: false, error: 'Cannot cancel request after game has started' };
  }

  return { canCancel: true };
}

export function validateCanAcceptRequest(
  request: JoinRequest,
  event: Event,
  organizerId: string
): { canAccept: boolean; error?: string } {

  if (event.organizerId !== organizerId) {
    return { canAccept: false, error: 'Only the organizer can accept requests' };
  }


  if (request.status !== 'pending') {
    return { canAccept: false, error: 'Only pending requests can be accepted' };
  }


  if (hasEventStarted(event)) {
    return { canAccept: false, error: 'Cannot accept request after game has started' };
  }


  if (!hasEventCapacity(event)) {
    return { canAccept: false, error: 'Event is full' };
  }

  return { canAccept: true };
}

export function validateCanRejectRequest(
  request: JoinRequest,
  event: Event,
  organizerId: string
): { canReject: boolean; error?: string } {

  if (event.organizerId !== organizerId) {
    return { canReject: false, error: 'Only the organizer can reject requests' };
  }


  if (request.status !== 'pending') {
    return { canReject: false, error: 'Only pending requests can be rejected' };
  }

  return { canReject: true };
}

export function validateIsOrganizer(event: Event, userId: string): boolean {
  return event.organizerId === userId;
}
