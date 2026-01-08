

export const mockEvent = {
  id: 'event-1',
  title: 'Basketball Game',
  sportType: 'Basketball',
  location: 'Sports Center',
  description: 'A friendly basketball game',
  startTime: new Date(Date.now() + 86400000).toISOString(),
  endTime: new Date(Date.now() + 86400000 + 7200000).toISOString(),
  maxPlayers: 10,
  organizerId: 'user-1',
  participants: ['user-1'],
  status: 'upcoming' as const,
  createdAt: new Date().toISOString(),
};

export const mockEvents = [
  mockEvent,
  {
    id: 'event-2',
    title: 'Football Match',
    sportType: 'Football',
    location: 'Football Field',
    description: 'Weekly football match',
    startTime: new Date(Date.now() + 172800000).toISOString(),
    maxPlayers: 22,
    organizerId: 'user-2',
    participants: ['user-2', 'user-1'],
    status: 'upcoming' as const,
    createdAt: new Date().toISOString(),
  },
];
