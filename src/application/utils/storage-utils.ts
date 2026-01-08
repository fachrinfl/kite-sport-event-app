import { storageService } from '../services/storage-service';

export const StorageKeys = {

  CURRENT_USER: 'current_user',
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',


  THEME: 'theme',
  LANGUAGE: 'language',
  ONBOARDING_COMPLETED: 'onboarding_completed',


  NOTIFICATIONS_ENABLED: 'notifications_enabled',
  BIOMETRIC_ENABLED: 'biometric_enabled',
} as const;

export function getStorageValue<T>(
  key: string,
  defaultValue: T,
  type: 'string' | 'number' | 'boolean' | 'object' = 'string'
): T {
  switch (type) {
    case 'string':
      return (storageService.getString(key) ?? defaultValue) as T;
    case 'number':
      return (storageService.getNumber(key) ?? defaultValue) as T;
    case 'boolean':
      return (storageService.getBoolean(key) ?? defaultValue) as T;
    case 'object':
      return (storageService.getObject<T>(key) ?? defaultValue) as T;
    default:
      return defaultValue;
  }
}

export function setStorageValue<T>(
  key: string,
  value: T,
  type: 'string' | 'number' | 'boolean' | 'object' = 'string'
): void {
  switch (type) {
    case 'string':
      storageService.setString(key, value as string);
      break;
    case 'number':
      storageService.setNumber(key, value as number);
      break;
    case 'boolean':
      storageService.setBoolean(key, value as boolean);
      break;
    case 'object':
      storageService.setObject(key, value);
      break;
  }
}

export function removeStorageValue(key: string): boolean {
  return storageService.remove(key);
}

export function clearAllStorage(): void {
  storageService.clearAll();
}

export function hasStorageKey(key: string): boolean {
  return storageService.contains(key);
}

export function getAllStorageKeys(): string[] {
  return storageService.getAllKeys();
}
