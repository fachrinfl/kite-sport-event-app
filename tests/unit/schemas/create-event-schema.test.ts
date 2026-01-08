/**
 * Create Event Schema Tests
 * 
 * Unit tests for create event schema validation
 */

import { createEventSchema } from '../../../src/features/events/schemas/create-event-schema';

describe('Create Event Schema', () => {
  const futureDate = new Date(Date.now() + 86400000);
  const futureTime = new Date(Date.now() + 86400000);
  futureTime.setHours(14, 30, 0, 0);

  const validData = {
    title: 'Basketball Game',
    sportType: 'Basketball',
    location: 'Sports Center',
    startDate: futureDate,
    startTime: futureTime,
    maxPlayers: '10',
  };

  it('should validate correct event data', () => {
    const result = createEventSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should reject empty title', () => {
    const invalidData = {
      ...validData,
      title: '',
    };

    const result = createEventSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Event title is required');
    }
  });

  it('should reject empty sport type', () => {
    const invalidData = {
      ...validData,
      sportType: '',
    };

    const result = createEventSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Sport type is required');
    }
  });

  it('should reject empty location', () => {
    const invalidData = {
      ...validData,
      location: '',
    };

    const result = createEventSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Location is required');
    }
  });

  it('should reject missing start date', () => {
    const invalidData = {
      ...validData,
      startDate: undefined,
    };

    const result = createEventSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('should reject missing start time', () => {
    const invalidData = {
      ...validData,
      startTime: undefined,
    };

    const result = createEventSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('should reject max players less than 1', () => {
    const invalidData = {
      ...validData,
      maxPlayers: '0',
    };

    const result = createEventSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toContain('at least 1');
    }
  });

  it('should reject start time in the past', () => {
    const pastDate = new Date(Date.now() - 86400000);
    const pastTime = new Date(Date.now() - 86400000);
    pastTime.setHours(14, 30, 0, 0);

    const invalidData = {
      ...validData,
      startDate: pastDate,
      startTime: pastTime,
    };

    const result = createEventSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Start time must be in the future');
    }
  });

  it('should reject end time before start time', () => {
    const endDate = new Date(Date.now() + 86400000);
    const endTime = new Date(Date.now() + 86400000);
    endTime.setHours(10, 0, 0, 0); // Before start time

    const invalidData = {
      ...validData,
      endDate,
      endTime,
    };

    const result = createEventSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('End time must be after start time');
    }
  });

  it('should accept valid end time after start time', () => {
    const endDate = new Date(Date.now() + 86400000);
    const endTime = new Date(Date.now() + 86400000);
    endTime.setHours(16, 0, 0, 0); // After start time

    const validDataWithEnd = {
      ...validData,
      endDate,
      endTime,
    };

    const result = createEventSchema.safeParse(validDataWithEnd);
    expect(result.success).toBe(true);
  });

  it('should accept optional description', () => {
    const dataWithDescription = {
      ...validData,
      description: 'A fun basketball game',
    };

    const result = createEventSchema.safeParse(dataWithDescription);
    expect(result.success).toBe(true);
  });
});

