/**
 * Entity Types Tests
 * 
 * Tests for type definitions and type safety
 */

import { User, Event, JoinRequest, EventStatus, JoinRequestStatus } from '../../../src/shared/types/entities';

describe('Entity Types', () => {
  describe('User', () => {
    it('should have all required fields', () => {
      const user: User = {
        id: 'user-1',
        name: 'Test User',
        email: 'testuser@example.com',
        password: 'password123',
        createdEvents: [],
        joinedEvents: [],
      };

      expect(user.id).toBe('user-1');
      expect(user.name).toBe('Test User');
      expect(user.email).toBe('testuser@example.com');
      expect(user.password).toBe('password123');
      expect(user.createdEvents).toEqual([]);
      expect(user.joinedEvents).toEqual([]);
    });

    it('should allow empty arrays for events', () => {
      const user: User = {
        id: 'user-2',
        name: 'Another User',
        email: 'anotheruser@example.com',
        password: 'pass456',
        createdEvents: ['event-1', 'event-2'],
        joinedEvents: ['event-3'],
      };

      expect(user.createdEvents).toHaveLength(2);
      expect(user.joinedEvents).toHaveLength(1);
    });
  });

  describe('Event', () => {
    it('should have all required fields', () => {
      const event: Event = {
        id: 'event-1',
        title: 'Basketball Game',
        sportType: 'Basketball',
        location: 'Sports Center',
        startTime: new Date().toISOString(),
        maxPlayers: 10,
        organizerId: 'user-1',
        participants: [],
        createdAt: new Date().toISOString(),
      };

      expect(event.id).toBe('event-1');
      expect(event.title).toBe('Basketball Game');
      expect(event.sportType).toBe('Basketball');
      expect(event.maxPlayers).toBe(10);
    });

    it('should allow optional fields', () => {
      const event: Event = {
        id: 'event-2',
        title: 'Football Match',
        sportType: 'Football',
        location: 'Field',
        description: 'A friendly match',
        startTime: new Date().toISOString(),
        endTime: new Date(Date.now() + 7200000).toISOString(),
        maxPlayers: 22,
        organizerId: 'user-1',
        participants: ['user-2'],
        status: 'upcoming',
        createdAt: new Date().toISOString(),
      };

      expect(event.description).toBe('A friendly match');
      expect(event.endTime).toBeDefined();
      expect(event.status).toBe('upcoming');
    });

    it('should validate EventStatus type', () => {
      const statuses: EventStatus[] = ['upcoming', 'ongoing', 'finished'];
      statuses.forEach((status) => {
        expect(['upcoming', 'ongoing', 'finished']).toContain(status);
      });
    });
  });

  describe('JoinRequest', () => {
    it('should have all required fields', () => {
      const joinRequest: JoinRequest = {
        id: 'request-1',
        eventId: 'event-1',
        userId: 'user-1',
        status: 'pending',
        createdAt: new Date().toISOString(),
      };

      expect(joinRequest.id).toBe('request-1');
      expect(joinRequest.eventId).toBe('event-1');
      expect(joinRequest.userId).toBe('user-1');
      expect(joinRequest.status).toBe('pending');
    });

    it('should validate JoinRequestStatus type', () => {
      const statuses: JoinRequestStatus[] = [
        'pending',
        'accepted',
        'rejected',
        'expired',
        'cancelled',
      ];
      statuses.forEach((status) => {
        expect([
          'pending',
          'accepted',
          'rejected',
          'expired',
          'cancelled',
        ]).toContain(status);
      });
    });
  });
});

