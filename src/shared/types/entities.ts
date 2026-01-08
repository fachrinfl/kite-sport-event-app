

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  createdEvents: string[];
  joinedEvents: string[];
}

export type EventStatus = 'upcoming' | 'ongoing' | 'finished';

export interface Event {
  id: string;
  title: string;
  sportType: string;
  location: string;
  description?: string;
  startTime: string;
  endTime?: string;
  maxPlayers: number;
  organizerId: string;
  participants: string[];
  status?: EventStatus;
  createdAt: string;
}

export type JoinRequestStatus = 'pending' | 'accepted' | 'rejected' | 'expired' | 'cancelled';

export interface JoinRequest {
  id: string;
  eventId: string;
  userId: string;
  status: JoinRequestStatus;
  createdAt: string;
}
