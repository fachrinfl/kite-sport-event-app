

jest.mock('expo', () => ({}));

jest.mock('expo/src/winter/index', () => require('./mocks/expo-winter-index'), { virtual: true });
jest.mock('expo/src/winter/runtime', () => ({}), { virtual: true });
jest.mock('expo/src/winter/runtime.native', () => ({
  __EXPO_IMPORT_META_REGISTRY__: (global as any).__EXPO_IMPORT_META_REGISTRY__ || {},
}), { virtual: true });

jest.mock('expo/src/winter/installGlobal', () => {
  const registry = (global as any).__EXPO_IMPORT_META_REGISTRY__ || {};
  return {
    installGlobal: jest.fn((name: string, getter: () => any) => {
      registry[name] = getter();
    }),
    getValue: jest.fn(() => registry),
    BUILTIN_SYMBOL: Symbol.for('expo.builtin'),
    defineLazyObjectProperty: jest.fn(),
  };
}, { virtual: true });
jest.mock('expo-constants', () => ({
  default: {
    appOwnership: 'expo',
    expoVersion: '54.0.0',
  },
}));

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
  }),
  usePathname: () => '/',
  useSegments: () => [],
  Link: 'Link',
  Stack: {
    Screen: 'Stack.Screen',
  },
  Tabs: {
    Screen: 'Tabs.Screen',
  },
}));

jest.mock('react-native-mmkv', () => {
  const mockStorage = new Map();
  return {
    createMMKV: jest.fn(() => ({
      set: jest.fn((key: string, value: any) => {
        mockStorage.set(key, value);
      }),
      getString: jest.fn((key: string) => mockStorage.get(key)),
      getNumber: jest.fn((key: string) => mockStorage.get(key)),
      getBoolean: jest.fn((key: string) => mockStorage.get(key)),
      getBuffer: jest.fn((key: string) => mockStorage.get(key)),
      contains: jest.fn((key: string) => mockStorage.has(key)),
      getAllKeys: jest.fn(() => Array.from(mockStorage.keys())),
      delete: jest.fn((key: string) => mockStorage.delete(key)),
      clearAll: jest.fn(() => mockStorage.clear()),
      recrypt: jest.fn(),
      size: 0,
      trim: jest.fn(),
    })),
    useMMKVString: jest.fn(() => [undefined, jest.fn()]),
    useMMKVNumber: jest.fn(() => [undefined, jest.fn()]),
    useMMKVBoolean: jest.fn(() => [undefined, jest.fn()]),
    useMMKVObject: jest.fn(() => [undefined, jest.fn()]),
  };
});

global.console = {
  ...console,
  warn: jest.fn(),
  error: jest.fn(),
};

jest.setTimeout(10000);
