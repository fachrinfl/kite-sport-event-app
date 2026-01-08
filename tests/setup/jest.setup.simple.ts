jest.mock('expo', () => ({}));
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
  }),
  usePathname: () => '/',
  useSegments: () => [],
}));
jest.mock('react-native', () => require('react-native/jest/mock'));
jest.mock('react-native-mmkv', () => require('./mocks/storage'));
jest.mock('@expo/vector-icons', () => ({
  Ionicons: 'Ionicons',
}));

