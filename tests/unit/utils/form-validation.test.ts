/**
 * Form Validation Tests
 * 
 * Unit tests for form validation utilities
 */

import {
  validateRequired,
  validateMinLength,
  validateMaxLength,
  validateEmail,
  validatePassword,
  validatePasswordConfirmation,
  validateNumberRange,
  validateMinNumber,
  validateUsername,
} from '../../../src/shared/utils/validation/form-validation';

describe('Form Validation', () => {
  describe('validateRequired', () => {
    it('should return null for non-empty string', () => {
      expect(validateRequired('test', 'Field')).toBeNull();
    });

    it('should return error for empty string', () => {
      expect(validateRequired('', 'Field')).toBe('Field is required');
    });

    it('should return error for whitespace-only string', () => {
      expect(validateRequired('   ', 'Field')).toBe('Field is required');
    });

    it('should return error for undefined', () => {
      expect(validateRequired(undefined, 'Field')).toBe('Field is required');
    });

    it('should return error for null', () => {
      expect(validateRequired(null, 'Field')).toBe('Field is required');
    });
  });

  describe('validateMinLength', () => {
    it('should return null for string with sufficient length', () => {
      expect(validateMinLength('test', 3, 'Field')).toBeNull();
    });

    it('should return error for string shorter than minimum', () => {
      expect(validateMinLength('te', 3, 'Field')).toBe(
        'Field must be at least 3 characters'
      );
    });
  });

  describe('validateMaxLength', () => {
    it('should return null for string within max length', () => {
      expect(validateMaxLength('test', 10, 'Field')).toBeNull();
    });

    it('should return error for string longer than maximum', () => {
      expect(validateMaxLength('testtesttest', 10, 'Field')).toBe(
        'Field must be at most 10 characters'
      );
    });
  });

  describe('validateEmail', () => {
    it('should return null for valid email', () => {
      expect(validateEmail('test@example.com')).toBeNull();
      expect(validateEmail('user.name@domain.co.uk')).toBeNull();
    });

    it('should return error for invalid email', () => {
      expect(validateEmail('invalid')).toBe('Invalid email format');
      expect(validateEmail('test@')).toBe('Invalid email format');
      expect(validateEmail('@example.com')).toBe('Invalid email format');
      expect(validateEmail('test@example')).toBe('Invalid email format');
    });
  });

  describe('validatePassword', () => {
    it('should return null for valid password', () => {
      expect(validatePassword('password123')).toBeNull();
      expect(validatePassword('123456')).toBeNull();
    });

    it('should return error for short password', () => {
      expect(validatePassword('12345')).toBe('Password must be at least 6 characters');
    });
  });

  describe('validatePasswordConfirmation', () => {
    it('should return null when passwords match', () => {
      expect(validatePasswordConfirmation('password123', 'password123')).toBeNull();
    });

    it('should return error when passwords do not match', () => {
      expect(validatePasswordConfirmation('password123', 'password456')).toBe(
        'Passwords do not match'
      );
    });
  });

  describe('validateNumberRange', () => {
    it('should return null for number within range', () => {
      expect(validateNumberRange(5, 1, 10, 'Field')).toBeNull();
    });

    it('should return error for number below minimum', () => {
      expect(validateNumberRange(0, 1, 10, 'Field')).toBe(
        'Field must be between 1 and 10'
      );
    });

    it('should return error for number above maximum', () => {
      expect(validateNumberRange(11, 1, 10, 'Field')).toBe(
        'Field must be between 1 and 10'
      );
    });
  });

  describe('validateMinNumber', () => {
    it('should return null for number above minimum', () => {
      expect(validateMinNumber(5, 1, 'Field')).toBeNull();
    });

    it('should return error for number below minimum', () => {
      expect(validateMinNumber(0, 1, 'Field')).toBe('Field must be at least 1');
    });
  });

  describe('validateUsername', () => {
    it('should return null for valid username', () => {
      expect(validateUsername('testuser')).toBeNull();
      expect(validateUsername('user123')).toBeNull();
      expect(validateUsername('user_name')).toBeNull();
    });

    it('should return error for username with invalid characters', () => {
      expect(validateUsername('user-name')).toBe(
        'Username can only contain letters, numbers, and underscores'
      );
      expect(validateUsername('user name')).toBe(
        'Username can only contain letters, numbers, and underscores'
      );
      expect(validateUsername('user@name')).toBe(
        'Username can only contain letters, numbers, and underscores'
      );
    });

    it('should return error for username too short', () => {
      expect(validateUsername('ab')).toBe('Username must be at least 3 characters');
    });

    it('should return error for username too long', () => {
      expect(validateUsername('a'.repeat(21))).toBe('Username must be at most 20 characters');
    });
  });
});

