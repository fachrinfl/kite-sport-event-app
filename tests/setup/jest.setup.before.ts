const mockRegistry: Record<string, any> = {};

(global as any).__EXPO_IMPORT_META_REGISTRY__ = mockRegistry;

Object.defineProperty(global, '__EXPO_IMPORT_META_REGISTRY__', {
  value: mockRegistry,
  writable: true,
  configurable: true,
});
