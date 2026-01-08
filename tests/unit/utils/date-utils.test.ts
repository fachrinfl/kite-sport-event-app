/**
 * Date Utils Tests
 * 
 * Unit tests for date formatting utilities
 */

import {
  formatDate,
  formatTime,
  formatDateTime,
  formatRelativeTime,
  formatEventTimeRange,
  isToday,
  isTomorrow,
  formatSmartDate,
} from '../../../src/shared/utils/formatting/date-utils';

describe('Date Utils', () => {
  const testDate = new Date('2024-01-15T14:30:00Z');
  const testDateISO = testDate.toISOString();

  describe('formatDate', () => {
    it('should format date correctly', () => {
      const formatted = formatDate(testDateISO);
      expect(formatted).toContain('January');
      expect(formatted).toContain('15');
      expect(formatted).toContain('2024');
    });
  });

  describe('formatTime', () => {
    it('should format time correctly', () => {
      const formatted = formatTime(testDateISO);
      expect(formatted).toMatch(/\d{1,2}:\d{2}\s(AM|PM)/);
    });
  });

  describe('formatDateTime', () => {
    it('should format date and time correctly', () => {
      const formatted = formatDateTime(testDateISO);
      expect(formatted).toContain('January');
      expect(formatted).toMatch(/\d{1,2}:\d{2}\s(AM|PM)/);
    });
  });

  describe('formatRelativeTime', () => {
    it('should format future time correctly', () => {
      const futureDate = new Date(Date.now() + 3600000); // 1 hour from now
      const formatted = formatRelativeTime(futureDate.toISOString());
      expect(formatted).toContain('in');
      expect(formatted).toContain('hour');
    });

    it('should format past time correctly', () => {
      const pastDate = new Date(Date.now() - 3600000); // 1 hour ago
      const formatted = formatRelativeTime(pastDate.toISOString());
      expect(formatted).toContain('ago');
      expect(formatted).toMatch(/(hour|minute|second|day)/);
    });

    it('should return "now" for very recent future time', () => {
      const nearFuture = new Date(Date.now() + 1000); // 1 second from now
      const formatted = formatRelativeTime(nearFuture.toISOString());
      expect(formatted).toBe('now');
    });

    it('should return "just now" for very recent past time', () => {
      const nearPast = new Date(Date.now() - 1000); // 1 second ago
      const formatted = formatRelativeTime(nearPast.toISOString());
      expect(formatted).toMatch(/^(just now|1 second ago|a few seconds ago|\d+ (second|minute|hour|day)s? ago)$/);
    });
  });

  describe('formatEventTimeRange', () => {
    it('should format time range with end time', () => {
      const startTime = new Date('2024-01-15T14:30:00Z').toISOString();
      const endTime = new Date('2024-01-15T16:30:00Z').toISOString();
      const formatted = formatEventTimeRange(startTime, endTime);
      expect(formatted).toContain('-');
    });

    it('should format only start time if end time not provided', () => {
      const startTime = new Date('2024-01-15T14:30:00Z').toISOString();
      const formatted = formatEventTimeRange(startTime);
      expect(formatted).not.toContain('-');
    });
  });

  describe('isToday', () => {
    it('should return true for today', () => {
      const today = new Date().toISOString();
      expect(isToday(today)).toBe(true);
    });

    it('should return false for yesterday', () => {
      const yesterday = new Date(Date.now() - 86400000).toISOString();
      expect(isToday(yesterday)).toBe(false);
    });

    it('should return false for tomorrow', () => {
      const tomorrow = new Date(Date.now() + 86400000).toISOString();
      expect(isToday(tomorrow)).toBe(false);
    });
  });

  describe('isTomorrow', () => {
    it('should return true for tomorrow', () => {
      const tomorrow = new Date(Date.now() + 86400000).toISOString();
      expect(isTomorrow(tomorrow)).toBe(true);
    });

    it('should return false for today', () => {
      const today = new Date().toISOString();
      expect(isTomorrow(today)).toBe(false);
    });

    it('should return false for day after tomorrow', () => {
      const dayAfterTomorrow = new Date(Date.now() + 172800000).toISOString();
      expect(isTomorrow(dayAfterTomorrow)).toBe(false);
    });
  });

  describe('formatSmartDate', () => {
    it('should return "Today" for today', () => {
      const today = new Date().toISOString();
      expect(formatSmartDate(today)).toBe('Today');
    });

    it('should return "Tomorrow" for tomorrow', () => {
      const tomorrow = new Date(Date.now() + 86400000).toISOString();
      expect(formatSmartDate(tomorrow)).toBe('Tomorrow');
    });

    it('should return formatted date for other dates', () => {
      const futureDate = new Date('2024-12-25T00:00:00Z').toISOString();
      const formatted = formatSmartDate(futureDate);
      expect(formatted).toContain('December');
      expect(formatted).toContain('25');
    });
  });
});

