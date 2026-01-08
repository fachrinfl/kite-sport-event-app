import { createMMKV } from "react-native-mmkv";

export const storage = createMMKV({
  id: "kitesports-storage",
});

export const createUserStorage = (userId: string) => {
  return createMMKV({
    id: `user-${userId}-storage`,
  });
};

export class StorageService {
  private instance: ReturnType<typeof createMMKV>;

  constructor(instance: ReturnType<typeof createMMKV> = storage) {
    this.instance = instance;
  }

  setString(key: string, value: string): void {
    this.instance.set(key, value);
  }

  getString(key: string): string | undefined {
    return this.instance.getString(key);
  }

  setNumber(key: string, value: number): void {
    this.instance.set(key, value);
  }

  getNumber(key: string): number | undefined {
    return this.instance.getNumber(key);
  }


  setBoolean(key: string, value: boolean): void {
    this.instance.set(key, value);
  }

  getBoolean(key: string): boolean | undefined {
    return this.instance.getBoolean(key);
  }


  setObject<T>(key: string, value: T): void {
    this.instance.set(key, JSON.stringify(value));
  }

  getObject<T>(key: string): T | undefined {
    const value = this.instance.getString(key);
    if (!value) return undefined;
    try {
      return JSON.parse(value) as T;
    } catch {
      return undefined;
    }
  }


  setBuffer(key: string, value: ArrayBuffer): void {
    this.instance.set(key, value);
  }

  getBuffer(key: string): ArrayBuffer | undefined {
    return this.instance.getBuffer(key);
  }


  contains(key: string): boolean {
    return this.instance.contains(key);
  }

  getAllKeys(): string[] {
    return this.instance.getAllKeys();
  }

  remove(key: string): boolean {


    const instance = this.instance as any;


    if (!this.instance.contains(key)) {
      return true;
    }


    try {

      const deleteMethod = instance["delete"];
      if (deleteMethod && typeof deleteMethod === "function") {
        deleteMethod.call(instance, key);
        return !this.instance.contains(key);
      }


      if (instance.delete && typeof instance.delete === "function") {
        instance.delete(key);
        return !this.instance.contains(key);
      }
    } catch (error) {

      console.warn(`Failed to delete key "${key}" from MMKV:`, error);
      return false;
    }


    console.warn(
      `MMKV delete method not found. Key "${key}" cannot be removed.`
    );
    return false;
  }

  clearAll(): void {
    this.instance.clearAll();
  }


  recrypt(key: string | undefined): void {
    this.instance.recrypt(key);
  }


  get size(): number {
    return this.instance.size;
  }

  trim(): void {
    this.instance.trim();
  }
}

export const storageService = new StorageService();
