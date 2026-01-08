/**
 * Register Schema Tests
 * 
 * Unit tests for register schema validation
 */

import { registerSchema } from '../../../src/features/auth/schemas/register-schema';

describe('Register Schema', () => {
  it('should validate correct register data', () => {
    const validData = {
      name: 'Test User',
      email: 'testuser@example.com',
      password: 'password123',
      confirmPassword: 'password123',
    };

    const result = registerSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should validate without confirmPassword', () => {
    const validData = {
      name: 'Test User',
      email: 'testuser@example.com',
      password: 'password123',
    };

    const result = registerSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should reject name too short', () => {
    const invalidData = {
      name: 'A',
      email: 'testuser@example.com',
      password: 'password123',
    };

    const result = registerSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toContain('at least 2 characters');
    }
  });

  it('should reject name too long', () => {
    const invalidData = {
      name: 'A'.repeat(51),
      email: 'testuser@example.com',
      password: 'password123',
    };

    const result = registerSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toContain('at most 50 characters');
    }
  });

  it('should reject invalid email format', () => {
    const invalidData = {
      name: 'Test User',
      email: 'invalid-email',
      password: 'password123',
    };

    const result = registerSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toContain('Invalid email format');
    }
  });

  it('should reject password too short', () => {
    const invalidData = {
      name: 'Test User',
      email: 'testuser@example.com',
      password: '12345',
    };

    const result = registerSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toContain('at least 6 characters');
    }
  });

  it('should reject when passwords do not match', () => {
    const invalidData = {
      name: 'Test User',
      email: 'testuser@example.com',
      password: 'password123',
      confirmPassword: 'password456',
    };

    const result = registerSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Passwords do not match');
    }
  });
});

