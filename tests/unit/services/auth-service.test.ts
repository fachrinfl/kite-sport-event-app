/**
 * Auth Service Tests
 * 
 * Unit tests for auth service
 */

import {
  login,
  register,
  logout,
  isAuthenticated,
  getAuthUser,
  initializeAuth,
} from '../../../src/features/auth/services/auth-service';
import {
  authenticateUser,
  createUser,
  getCurrentUser,
  setCurrentUser,
  getUserByEmail,
} from '../../../src/features/users/services/user-service';
import { useAuthStore } from '../../../src/application/store/auth-store';
import { validateRequired, validateEmail, validatePassword } from '../../../src/shared/utils/validation';
import { User } from '../../../src/shared/types';

// Mock dependencies
jest.mock('../../../src/features/users/services/user-service', () => ({
  authenticateUser: jest.fn(),
  createUser: jest.fn(),
  getCurrentUser: jest.fn(),
  setCurrentUser: jest.fn(),
  getUserByEmail: jest.fn(),
}));

jest.mock('../../../src/application/store/auth-store', () => ({
  useAuthStore: {
    getState: jest.fn(),
  },
}));

jest.mock('../../../src/shared/utils/validation', () => ({
  validateRequired: jest.fn(),
  validateEmail: jest.fn(),
  validatePassword: jest.fn(),
}));

describe('Auth Service', () => {
  const mockUser: User = {
    id: 'user-1',
    name: 'Test User',
    email: 'testuser@example.com',
    password: 'password123',
    createdEvents: [],
    joinedEvents: [],
  };

  const mockSetCurrentUser = jest.fn();
  const mockLogout = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useAuthStore.getState as jest.Mock).mockReturnValue({
      setCurrentUser: mockSetCurrentUser,
      logout: mockLogout,
    });
    (validateRequired as jest.Mock).mockReturnValue(null);
    (validateEmail as jest.Mock).mockReturnValue(null);
    (validatePassword as jest.Mock).mockReturnValue(null);
  });

  describe('login', () => {
    it('should login user with valid credentials', () => {
      (authenticateUser as jest.Mock).mockReturnValue(mockUser);

      const result = login('testuser@example.com', 'password123');

      expect(result.success).toBe(true);
      expect(result.user).toEqual(mockUser);
      expect(authenticateUser).toHaveBeenCalledWith('testuser@example.com', 'password123');
      expect(mockSetCurrentUser).toHaveBeenCalledWith(mockUser);
    });

    it('should return error if email is empty', () => {
      (validateRequired as jest.Mock).mockReturnValue('Email is required');

      const result = login('', 'password123');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Email is required');
      expect(authenticateUser).not.toHaveBeenCalled();
    });

    it('should return error if email is invalid', () => {
      (validateRequired as jest.Mock).mockReturnValue(null);
      (validateEmail as jest.Mock).mockReturnValue('Invalid email format');

      const result = login('invalid-email', 'password123');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Invalid email format');
      expect(authenticateUser).not.toHaveBeenCalled();
    });

    it('should return error if password is empty', () => {
      (validateRequired as jest.Mock)
        .mockReturnValueOnce(null) // for email
        .mockReturnValueOnce('Password is required'); // for password
      (validateEmail as jest.Mock).mockReturnValue(null);

      const result = login('testuser@example.com', '');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Password is required');
      expect(authenticateUser).not.toHaveBeenCalled();
    });

    it('should return error if credentials are invalid', () => {
      (validateRequired as jest.Mock)
        .mockReturnValueOnce(null) // for email
        .mockReturnValueOnce(null); // for password
      (validateEmail as jest.Mock).mockReturnValue(null);
      (authenticateUser as jest.Mock).mockReturnValue(null);

      const result = login('testuser@example.com', 'wrongpassword');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Invalid email or password');
    });
  });

  describe('register', () => {
    it('should register new user', () => {
      (getUserByEmail as jest.Mock).mockReturnValue(undefined);
      (createUser as jest.Mock).mockReturnValue(mockUser);

      const result = register('New User', 'newuser@example.com', 'password123', 'password123');

      expect(result.success).toBe(true);
      expect(result.user).toEqual(mockUser);
      expect(createUser).toHaveBeenCalledWith({
        name: 'New User',
        email: 'newuser@example.com',
        password: 'password123',
      });
      expect(setCurrentUser).toHaveBeenCalledWith(mockUser);
      expect(mockSetCurrentUser).toHaveBeenCalledWith(mockUser);
    });

    it('should return error if name is empty', () => {
      (validateRequired as jest.Mock).mockReturnValue('Name is required');

      const result = register('', 'newuser@example.com', 'password123', 'password123');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Name is required');
      expect(createUser).not.toHaveBeenCalled();
    });

    it('should return error if email is invalid', () => {
      (validateRequired as jest.Mock).mockReturnValueOnce(null);
      (validateEmail as jest.Mock).mockReturnValue('Invalid email format');

      const result = register('New User', 'invalid-email', 'password123', 'password123');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Invalid email format');
      expect(createUser).not.toHaveBeenCalled();
    });

    it('should return error if password is invalid', () => {
      (validateRequired as jest.Mock).mockReturnValue(null);
      (validateEmail as jest.Mock).mockReturnValue(null);
      (validatePassword as jest.Mock).mockReturnValue('Password is too short');

      const result = register('New User', 'newuser@example.com', '123', '123');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Password is too short');
      expect(createUser).not.toHaveBeenCalled();
    });

    it('should return error if passwords do not match', () => {
      const result = register('New User', 'newuser@example.com', 'password123', 'password456');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Passwords do not match');
      expect(createUser).not.toHaveBeenCalled();
    });

    it('should return error if email already exists', () => {
      (getUserByEmail as jest.Mock).mockReturnValue(mockUser);

      const result = register('Test User', 'testuser@example.com', 'password123', 'password123');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Email already taken');
      expect(createUser).not.toHaveBeenCalled();
    });

    it('should handle createUser errors', () => {
      (getUserByEmail as jest.Mock).mockReturnValue(undefined);
      (createUser as jest.Mock).mockImplementation(() => {
        throw new Error('Database error');
      });

      const result = register('New User', 'newuser@example.com', 'password123', 'password123');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Database error');
    });
  });

  describe('logout', () => {
    it('should logout user', () => {
      logout();

      expect(setCurrentUser).toHaveBeenCalledWith(null);
      expect(mockLogout).toHaveBeenCalled();
    });
  });

  describe('isAuthenticated', () => {
    it('should return true if user is authenticated', () => {
      (getCurrentUser as jest.Mock).mockReturnValue(mockUser);

      const result = isAuthenticated();

      expect(result).toBe(true);
    });

    it('should return false if user is not authenticated', () => {
      (getCurrentUser as jest.Mock).mockReturnValue(null);

      const result = isAuthenticated();

      expect(result).toBe(false);
    });
  });

  describe('getAuthUser', () => {
    it('should return current authenticated user', () => {
      (getCurrentUser as jest.Mock).mockReturnValue(mockUser);

      const user = getAuthUser();

      expect(user).toEqual(mockUser);
    });

    it('should return null if no user is authenticated', () => {
      (getCurrentUser as jest.Mock).mockReturnValue(null);

      const user = getAuthUser();

      expect(user).toBeNull();
    });
  });

  describe('initializeAuth', () => {
    it('should initialize auth state from storage', () => {
      (getCurrentUser as jest.Mock).mockReturnValue(mockUser);

      initializeAuth();

      expect(mockSetCurrentUser).toHaveBeenCalledWith(mockUser);
    });

    it('should not set user if no current user in storage', () => {
      (getCurrentUser as jest.Mock).mockReturnValue(null);

      initializeAuth();

      expect(mockSetCurrentUser).not.toHaveBeenCalled();
    });
  });
});

