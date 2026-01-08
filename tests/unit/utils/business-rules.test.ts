/**
 * Business Rules Tests
 * 
 * Unit tests for business rules validation
 */

import {
  validateEventStartTime,
  validateEventEndTime,
  validateMaxPlayers,
  validateCanJoinEvent,
  validateCanCancelRequest,
  validateCanAcceptRequest,
  validateCanRejectRequest,
  validateIsOrganizer,
} from '../../../src/shared/utils/validation/business-rules';
import { getEventById, hasEventStarted, isEventFull, hasEventCapacity } from '../../../src/features/events/services/event-service';
import { getActiveJoinRequest } from '../../../src/features/join-requests/services/join-request-service';
import { Event, JoinRequest } from '../../../src/shared/types';

// Mock dependencies
jest.mock('../../../src/features/events/services/event-service', () => ({
  getEventById: jest.fn(),
  hasEventStarted: jest.fn(),
  isEventFull: jest.fn(),
  hasEventCapacity: jest.fn(),
}));

jest.mock('../../../src/features/join-requests/services/join-request-service', () => ({
  getActiveJoinRequest: jest.fn(),
}));

describe('Business Rules Validation', () => {
  const futureDate = new Date(Date.now() + 86400000).toISOString();
  const pastDate = new Date(Date.now() - 86400000).toISOString();

  const mockEvent: Event = {
    id: 'event-1',
    title: 'Basketball Game',
    sportType: 'Basketball',
    location: 'Sports Center',
    startTime: futureDate,
    maxPlayers: 10,
    organizerId: 'user-1',
    participants: ['user-2'],
    createdAt: new Date().toISOString(),
    status: 'upcoming',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (hasEventStarted as jest.Mock).mockReturnValue(false);
    (isEventFull as jest.Mock).mockReturnValue(false);
    (hasEventCapacity as jest.Mock).mockReturnValue(true);
    (getActiveJoinRequest as jest.Mock).mockReturnValue(undefined);
  });

  describe('validateEventStartTime', () => {
    it('should return null for future start time', () => {
      expect(validateEventStartTime(futureDate)).toBeNull();
    });

    it('should return error for past start time', () => {
      expect(validateEventStartTime(pastDate)).toBe('Start time must be in the future');
    });

    it('should return error for current time', () => {
      const now = new Date().toISOString();
      expect(validateEventStartTime(now)).toBe('Start time must be in the future');
    });
  });

  describe('validateEventEndTime', () => {
    it('should return null if end time is after start time', () => {
      const endTime = new Date(Date.now() + 172800000).toISOString();
      expect(validateEventEndTime(futureDate, endTime)).toBeNull();
    });

    it('should return null if end time is not provided', () => {
      expect(validateEventEndTime(futureDate)).toBeNull();
    });

    it('should return error if end time is before start time', () => {
      expect(validateEventEndTime(futureDate, pastDate)).toBe(
        'End time must be after start time'
      );
    });

    it('should return error if end time equals start time', () => {
      expect(validateEventEndTime(futureDate, futureDate)).toBe(
        'End time must be after start time'
      );
    });
  });

  describe('validateMaxPlayers', () => {
    it('should return null for valid max players', () => {
      expect(validateMaxPlayers(10)).toBeNull();
      expect(validateMaxPlayers(1)).toBeNull();
    });

    it('should return error for max players less than 1', () => {
      expect(validateMaxPlayers(0)).toBe('Max players must be at least 1');
      expect(validateMaxPlayers(-1)).toBe('Max players must be at least 1');
    });
  });

  describe('validateCanJoinEvent', () => {
    it('should return canJoin true for valid event', () => {
      const result = validateCanJoinEvent(mockEvent, 'user-3');
      expect(result.canJoin).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it('should return error if event has started', () => {
      (hasEventStarted as jest.Mock).mockReturnValue(true);
      const result = validateCanJoinEvent(mockEvent, 'user-3');
      expect(result.canJoin).toBe(false);
      expect(result.error).toBe('Game already started');
    });

    it('should return error if event is full', () => {
      (isEventFull as jest.Mock).mockReturnValue(true);
      const result = validateCanJoinEvent(mockEvent, 'user-3');
      expect(result.canJoin).toBe(false);
      expect(result.error).toBe('Event is full');
    });

    it('should return error if user has active request', () => {
      const activeRequest: JoinRequest = {
        id: 'request-1',
        eventId: 'event-1',
        userId: 'user-3',
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      (getActiveJoinRequest as jest.Mock).mockReturnValue(activeRequest);
      const result = validateCanJoinEvent(mockEvent, 'user-3');
      expect(result.canJoin).toBe(false);
      expect(result.error).toBe('You already have an active request for this event');
    });
  });

  describe('validateCanCancelRequest', () => {
    const pendingRequest: JoinRequest = {
      id: 'request-1',
      eventId: 'event-1',
      userId: 'user-3',
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    it('should return canCancel true for pending request before event starts', () => {
      const result = validateCanCancelRequest(pendingRequest, mockEvent);
      expect(result.canCancel).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it('should return error if request is not pending', () => {
      const acceptedRequest: JoinRequest = {
        ...pendingRequest,
        status: 'accepted',
      };
      const result = validateCanCancelRequest(acceptedRequest, mockEvent);
      expect(result.canCancel).toBe(false);
      expect(result.error).toBe('Only pending requests can be cancelled');
    });

    it('should return error if event has started', () => {
      (hasEventStarted as jest.Mock).mockReturnValue(true);
      const result = validateCanCancelRequest(pendingRequest, mockEvent);
      expect(result.canCancel).toBe(false);
      expect(result.error).toBe('Cannot cancel request after game has started');
    });
  });

  describe('validateCanAcceptRequest', () => {
    const pendingRequest: JoinRequest = {
      id: 'request-1',
      eventId: 'event-1',
      userId: 'user-3',
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    it('should return canAccept true for valid request', () => {
      const result = validateCanAcceptRequest(pendingRequest, mockEvent, 'user-1');
      expect(result.canAccept).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it('should return error if not organizer', () => {
      const result = validateCanAcceptRequest(pendingRequest, mockEvent, 'user-2');
      expect(result.canAccept).toBe(false);
      expect(result.error).toBe('Only the organizer can accept requests');
    });

    it('should return error if request is not pending', () => {
      const acceptedRequest: JoinRequest = {
        ...pendingRequest,
        status: 'accepted',
      };
      const result = validateCanAcceptRequest(acceptedRequest, mockEvent, 'user-1');
      expect(result.canAccept).toBe(false);
      expect(result.error).toBe('Only pending requests can be accepted');
    });

    it('should return error if event has started', () => {
      (hasEventStarted as jest.Mock).mockReturnValue(true);
      const result = validateCanAcceptRequest(pendingRequest, mockEvent, 'user-1');
      expect(result.canAccept).toBe(false);
      expect(result.error).toBe('Cannot accept request after game has started');
    });

    it('should return error if event is full', () => {
      (hasEventCapacity as jest.Mock).mockReturnValue(false);
      const result = validateCanAcceptRequest(pendingRequest, mockEvent, 'user-1');
      expect(result.canAccept).toBe(false);
      expect(result.error).toBe('Event is full');
    });
  });

  describe('validateCanRejectRequest', () => {
    const pendingRequest: JoinRequest = {
      id: 'request-1',
      eventId: 'event-1',
      userId: 'user-3',
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    it('should return canReject true for valid request', () => {
      const result = validateCanRejectRequest(pendingRequest, mockEvent, 'user-1');
      expect(result.canReject).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it('should return error if not organizer', () => {
      const result = validateCanRejectRequest(pendingRequest, mockEvent, 'user-2');
      expect(result.canReject).toBe(false);
      expect(result.error).toBe('Only the organizer can reject requests');
    });

    it('should return error if request is not pending', () => {
      const acceptedRequest: JoinRequest = {
        ...pendingRequest,
        status: 'accepted',
      };
      const result = validateCanRejectRequest(acceptedRequest, mockEvent, 'user-1');
      expect(result.canReject).toBe(false);
      expect(result.error).toBe('Only pending requests can be rejected');
    });
  });

  describe('validateIsOrganizer', () => {
    it('should return true if user is organizer', () => {
      expect(validateIsOrganizer(mockEvent, 'user-1')).toBe(true);
    });

    it('should return false if user is not organizer', () => {
      expect(validateIsOrganizer(mockEvent, 'user-2')).toBe(false);
    });
  });
});

