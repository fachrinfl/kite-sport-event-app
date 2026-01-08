import { storageService } from '@/src/application/services/storage-service';
import { JoinRequest, JoinRequestStatus } from '@/src/shared/types';
import { getEventById, hasEventStarted, isEventFull, hasEventCapacity, addParticipantToEvent } from '@/src/features/events/services/event-service';
import { addJoinedEventToUser } from '@/src/features/users/services/user-service';

const JOIN_REQUESTS_STORAGE_KEY = 'joinRequests';

export function getAllJoinRequests(): JoinRequest[] {
  const requests = storageService.getObject<JoinRequest[]>(JOIN_REQUESTS_STORAGE_KEY);
  return requests || [];
}

export function getJoinRequestById(requestId: string): JoinRequest | undefined {
  const requests = getAllJoinRequests();
  return requests.find((request) => request.id === requestId);
}

export function getJoinRequestsByEventId(eventId: string): JoinRequest[] {
  const requests = getAllJoinRequests();
  return requests.filter((request) => request.eventId === eventId);
}

export function getJoinRequestsByUserId(userId: string): JoinRequest[] {
  const requests = getAllJoinRequests();
  return requests.filter((request) => request.userId === userId);
}

export function getActiveJoinRequest(eventId: string, userId: string): JoinRequest | undefined {
  const requests = getAllJoinRequests();
  return requests.find(
    (request) =>
      request.eventId === eventId &&
      request.userId === userId &&
      (request.status === 'pending' || request.status === 'accepted')
  );
}

export function createJoinRequest(
  eventId: string,
  userId: string
): JoinRequest {
  const requests = getAllJoinRequests();
  const event = getEventById(eventId);

  if (!event) {
    throw new Error('Event not found');
  }


  if (hasEventStarted(event)) {
    throw new Error('Game already started');
  }

  if (isEventFull(event)) {
    throw new Error('Event is full');
  }

  const activeRequest = getActiveJoinRequest(eventId, userId);
  if (activeRequest) {
    throw new Error('You already have an active request for this event');
  }

  const newRequest: JoinRequest = {
    id: `request-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    eventId,
    userId,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  requests.push(newRequest);
  storageService.setObject(JOIN_REQUESTS_STORAGE_KEY, requests);

  return newRequest;
}

export function updateJoinRequest(
  requestId: string,
  updates: Partial<JoinRequest>
): JoinRequest {
  const requests = getAllJoinRequests();
  const requestIndex = requests.findIndex((request) => request.id === requestId);

  if (requestIndex === -1) {
    throw new Error('Join request not found');
  }

  requests[requestIndex] = { ...requests[requestIndex], ...updates };
  storageService.setObject(JOIN_REQUESTS_STORAGE_KEY, requests);

  return requests[requestIndex];
}

export function cancelJoinRequest(requestId: string): JoinRequest {
  const request = getJoinRequestById(requestId);

  if (!request) {
    throw new Error('Join request not found');
  }

  if (request.status !== 'pending') {
    throw new Error('Only pending requests can be cancelled');
  }

  const event = getEventById(request.eventId);
  if (!event) {
    throw new Error('Event not found');
  }


  if (hasEventStarted(event)) {
    throw new Error('Cannot cancel request after game has started');
  }

  return updateJoinRequest(requestId, { status: 'cancelled' });
}

export function acceptJoinRequest(requestId: string): JoinRequest {
  const request = getJoinRequestById(requestId);

  if (!request) {
    throw new Error('Join request not found');
  }

  if (request.status !== 'pending') {
    throw new Error('Only pending requests can be accepted');
  }

  const event = getEventById(request.eventId);
  if (!event) {
    throw new Error('Event not found');
  }


  if (hasEventStarted(event)) {
    throw new Error('Cannot accept request after game has started');
  }

  if (!hasEventCapacity(event)) {
    throw new Error('Event is full');
  }

  const updatedRequest = updateJoinRequest(requestId, { status: 'accepted' });
  addParticipantToEvent(event.id, request.userId);
  addJoinedEventToUser(request.userId, event.id);

  return updatedRequest;
}

export function rejectJoinRequest(requestId: string): JoinRequest {
  const request = getJoinRequestById(requestId);

  if (!request) {
    throw new Error('Join request not found');
  }

  if (request.status !== 'pending') {
    throw new Error('Only pending requests can be rejected');
  }

  return updateJoinRequest(requestId, { status: 'rejected' });
}

export function expirePendingRequestsForEvent(eventId: string): void {
  const requests = getAllJoinRequests();
  const eventRequests = requests.filter(
    (request) => request.eventId === eventId && request.status === 'pending'
  );

  eventRequests.forEach((request) => {
    updateJoinRequest(request.id, { status: 'expired' });
  });
}

export function expireAllPendingRequests(): void {
  const requests = getAllJoinRequests();
  const now = new Date().toISOString();

  requests.forEach((request) => {
    if (request.status === 'pending') {
      const event = getEventById(request.eventId);
      if (event && event.startTime <= now) {
        updateJoinRequest(request.id, { status: 'expired' });
      }
    }
  });
}
