/**
 * Storage Utils Tests
 * 
 * Example unit test for storage utilities
 */

import { StorageKeys, getStorageValue, setStorageValue, removeStorageValue } from '../../../src/application/utils/storage-utils';
import { storageService } from '../../../src/application/services/storage-service';

// Mock storage service
jest.mock('../../../src/application/services/storage-service', () => ({
  storageService: {
    getString: jest.fn(),
    setString: jest.fn(),
    getNumber: jest.fn(),
    setNumber: jest.fn(),
    getBoolean: jest.fn(),
    setBoolean: jest.fn(),
    getObject: jest.fn(),
    setObject: jest.fn(),
    remove: jest.fn(),
  },
}));

describe('Storage Utils', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getStorageValue', () => {
    it('should get string value with fallback', () => {
      (storageService.getString as jest.Mock).mockReturnValue('test-value');
      const result = getStorageValue(StorageKeys.CURRENT_USER, 'default', 'string');
      expect(result).toBe('test-value');
      expect(storageService.getString).toHaveBeenCalledWith(StorageKeys.CURRENT_USER);
    });

    it('should return default value when key does not exist', () => {
      (storageService.getString as jest.Mock).mockReturnValue(undefined);
      const result = getStorageValue(StorageKeys.CURRENT_USER, 'default', 'string');
      expect(result).toBe('default');
    });

    it('should get number value', () => {
      (storageService.getNumber as jest.Mock).mockReturnValue(42);
      const result = getStorageValue(StorageKeys.THEME, 0, 'number');
      expect(result).toBe(42);
      expect(storageService.getNumber).toHaveBeenCalledWith(StorageKeys.THEME);
    });

    it('should get boolean value', () => {
      (storageService.getBoolean as jest.Mock).mockReturnValue(true);
      const result = getStorageValue(StorageKeys.NOTIFICATIONS_ENABLED, false, 'boolean');
      expect(result).toBe(true);
      expect(storageService.getBoolean).toHaveBeenCalledWith(StorageKeys.NOTIFICATIONS_ENABLED);
    });
  });

  describe('setStorageValue', () => {
    it('should set string value', () => {
      setStorageValue(StorageKeys.CURRENT_USER, 'test-user', 'string');
      expect(storageService.setString).toHaveBeenCalledWith(StorageKeys.CURRENT_USER, 'test-user');
    });

    it('should set number value', () => {
      setStorageValue(StorageKeys.THEME, 1, 'number');
      expect(storageService.setNumber).toHaveBeenCalledWith(StorageKeys.THEME, 1);
    });

    it('should set boolean value', () => {
      setStorageValue(StorageKeys.NOTIFICATIONS_ENABLED, true, 'boolean');
      expect(storageService.setBoolean).toHaveBeenCalledWith(StorageKeys.NOTIFICATIONS_ENABLED, true);
    });
  });

  describe('removeStorageValue', () => {
    it('should remove storage value', () => {
      (storageService.remove as jest.Mock).mockReturnValue(true);
      const result = removeStorageValue(StorageKeys.CURRENT_USER);
      expect(result).toBe(true);
      expect(storageService.remove).toHaveBeenCalledWith(StorageKeys.CURRENT_USER);
    });
  });
});

