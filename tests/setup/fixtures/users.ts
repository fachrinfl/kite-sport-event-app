

export const mockUser = {
  id: 'user-1',
  name: 'Test User',
  email: 'testuser@example.com',
  password: 'password123',
  createdEvents: [] as string[],
  joinedEvents: [] as string[],
};

export const mockUsers = [
  mockUser,
  {
    id: 'user-2',
    name: 'Another User',
    email: 'anotheruser@example.com',
    password: 'password456',
    createdEvents: ['event-1'],
    joinedEvents: ['event-2'],
  },
];
