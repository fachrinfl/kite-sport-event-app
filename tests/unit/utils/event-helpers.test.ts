/**
 * Event Helpers Tests
 * 
 * Unit tests for event helper functions
 */

import {
  filterEventsBySportType,
  filterEventsByLocation,
  filterUpcomingEvents,
  filterOngoingEvents,
  filterFinishedEvents,
  searchEvents,
  getEventsByOrganizer,
  getEventsUserIsParticipating,
} from '../../../src/shared/utils/helpers/event-helpers';
import { Event } from '../../../src/shared/types';

describe('Event Helpers', () => {
  const futureDate = new Date(Date.now() + 86400000).toISOString();
  const pastDate = new Date(Date.now() - 86400000).toISOString();
  const futureEndDate = new Date(Date.now() + 172800000).toISOString();

  const mockEvents: Event[] = [
    {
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
    },
    {
      id: 'event-2',
      title: 'Football Match',
      sportType: 'Football',
      location: 'Football Field',
      startTime: pastDate,
      endTime: futureEndDate,
      maxPlayers: 22,
      organizerId: 'user-2',
      participants: ['user-1', 'user-3'],
      createdAt: new Date().toISOString(),
      status: 'ongoing',
    },
    {
      id: 'event-3',
      title: 'Tennis Tournament',
      sportType: 'Tennis',
      location: 'Tennis Court',
      startTime: pastDate,
      endTime: pastDate,
      maxPlayers: 4,
      organizerId: 'user-1',
      participants: [],
      createdAt: new Date().toISOString(),
      status: 'finished',
    },
    {
      id: 'event-4',
      title: 'Basketball Practice',
      sportType: 'Basketball',
      location: 'Gym',
      startTime: futureDate,
      maxPlayers: 10,
      organizerId: 'user-3',
      participants: ['user-1'],
      createdAt: new Date().toISOString(),
      status: 'upcoming',
    },
  ];

  describe('filterEventsBySportType', () => {
    it('should filter events by sport type', () => {
      const filtered = filterEventsBySportType(mockEvents, 'Basketball');
      expect(filtered).toHaveLength(2);
      expect(filtered.every((e) => e.sportType === 'Basketball')).toBe(true);
    });

    it('should be case insensitive', () => {
      const filtered = filterEventsBySportType(mockEvents, 'basketball');
      expect(filtered).toHaveLength(2);
    });

    it('should return empty array if no matches', () => {
      const filtered = filterEventsBySportType(mockEvents, 'Soccer');
      expect(filtered).toEqual([]);
    });
  });

  describe('filterEventsByLocation', () => {
    it('should filter events by location', () => {
      const filtered = filterEventsByLocation(mockEvents, 'Sports Center');
      expect(filtered).toHaveLength(1);
      expect(filtered[0].location).toBe('Sports Center');
    });

    it('should be case insensitive', () => {
      const filtered = filterEventsByLocation(mockEvents, 'sports center');
      expect(filtered).toHaveLength(1);
    });

    it('should match partial location', () => {
      const filtered = filterEventsByLocation(mockEvents, 'Field');
      expect(filtered).toHaveLength(1);
      expect(filtered[0].location).toBe('Football Field');
    });
  });

  describe('filterUpcomingEvents', () => {
    it('should return only upcoming events sorted by start time', () => {
      const filtered = filterUpcomingEvents(mockEvents);
      expect(filtered).toHaveLength(2);
      expect(new Date(filtered[0].startTime).getTime()).toBeLessThanOrEqual(new Date(filtered[1].startTime).getTime());
      expect(filtered.every((e) => e.startTime > new Date().toISOString())).toBe(
        true
      );
    });
  });

  describe('filterOngoingEvents', () => {
    it('should return only ongoing events', () => {
      const filtered = filterOngoingEvents(mockEvents);
      expect(filtered).toHaveLength(1);
      expect(filtered[0].id).toBe('event-2');
    });
  });

  describe('filterFinishedEvents', () => {
    it('should return only finished events', () => {
      const filtered = filterFinishedEvents(mockEvents);
      expect(filtered).toHaveLength(1);
      expect(filtered[0].id).toBe('event-3');
    });
  });

  describe('searchEvents', () => {
    it('should search events by title', () => {
      const results = searchEvents(mockEvents, 'Basketball');
      expect(results).toHaveLength(2);
      expect(results.every((e) => e.title.includes('Basketball'))).toBe(true);
    });

    it('should search events by sport type', () => {
      const results = searchEvents(mockEvents, 'Football');
      expect(results).toHaveLength(1);
      expect(results[0].sportType).toBe('Football');
    });

    it('should search events by location', () => {
      const results = searchEvents(mockEvents, 'Court');
      expect(results).toHaveLength(1);
      expect(results[0].location).toBe('Tennis Court');
    });

    it('should search events by description', () => {
      const eventsWithDescription: Event[] = [
        {
          ...mockEvents[0],
          description: 'A fun basketball game',
        },
      ];
      const results = searchEvents(eventsWithDescription, 'fun');
      expect(results).toHaveLength(1);
    });

    it('should be case insensitive', () => {
      const results = searchEvents(mockEvents, 'basketball');
      expect(results).toHaveLength(2);
    });

    it('should return empty array if no matches', () => {
      const results = searchEvents(mockEvents, 'Soccer');
      expect(results).toEqual([]);
    });
  });

  describe('getEventsByOrganizer', () => {
    it('should return events by organizer', () => {
      const events = getEventsByOrganizer(mockEvents, 'user-1');
      expect(events).toHaveLength(2);
      expect(events.every((e) => e.organizerId === 'user-1')).toBe(true);
    });

    it('should return empty array if no events found', () => {
      const events = getEventsByOrganizer(mockEvents, 'user-999');
      expect(events).toEqual([]);
    });
  });

  describe('getEventsUserIsParticipating', () => {
    it('should return events user is participating in', () => {
      const events = getEventsUserIsParticipating(mockEvents, 'user-1');
      expect(events).toHaveLength(2);
      expect(events.every((e) => e.participants.includes('user-1'))).toBe(true);
    });

    it('should return empty array if user is not participating', () => {
      const events = getEventsUserIsParticipating(mockEvents, 'user-999');
      expect(events).toEqual([]);
    });
  });
});

