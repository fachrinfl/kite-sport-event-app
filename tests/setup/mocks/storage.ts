

export const mockStorage = {
  data: new Map<string, any>(),

  set: jest.fn((key: string, value: any) => {
    mockStorage.data.set(key, value);
  }),

  getString: jest.fn((key: string) => {
    const value = mockStorage.data.get(key);
    return typeof value === "string" ? value : undefined;
  }),

  getNumber: jest.fn((key: string) => {
    const value = mockStorage.data.get(key);
    return typeof value === "number" ? value : undefined;
  }),

  getBoolean: jest.fn((key: string) => {
    const value = mockStorage.data.get(key);
    return typeof value === "boolean" ? value : undefined;
  }),

  getObject: jest.fn((key: string) => {
    const value = mockStorage.data.get(key);
    if (typeof value === "string") {
      try {
        return JSON.parse(value);
      } catch {
        return undefined;
      }
    }
    return value;
  }),

  contains: jest.fn((key: string) => mockStorage.data.has(key)),

  getAllKeys: jest.fn(() => Array.from(mockStorage.data.keys())),

  remove: jest.fn((key: string) => {
    return mockStorage.data.delete(key);
  }),

  clearAll: jest.fn(() => {
    mockStorage.data.clear();
  }),

  reset: () => {
    mockStorage.data.clear();
    jest.clearAllMocks();
  },
};
