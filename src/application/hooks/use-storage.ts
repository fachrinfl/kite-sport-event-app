import { useMMKVString, useMMKVNumber, useMMKVBoolean, useMMKVObject } from 'react-native-mmkv';
import { storage } from '../services/storage-service';

export function useStorageString(key: string, defaultValue?: string) {
  return useMMKVString(key, storage);
}

export function useStorageNumber(key: string, defaultValue?: number) {
  return useMMKVNumber(key, storage);
}

export function useStorageBoolean(key: string, defaultValue?: boolean) {
  return useMMKVBoolean(key, storage);
}

export function useStorageObject<T>(key: string, defaultValue?: T) {
  return useMMKVObject<T>(key, storage);
}
