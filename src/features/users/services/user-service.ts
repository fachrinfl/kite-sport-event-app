

import { storageService } from '@/src/application/services/storage-service';
import { User } from '@/src/shared/types';
import { StorageKeys } from '@/src/application/utils/storage-utils';

const USERS_STORAGE_KEY = 'users';
const CURRENT_USER_KEY = StorageKeys.CURRENT_USER;

export function getAllUsers(): User[] {
  const users = storageService.getObject<User[]>(USERS_STORAGE_KEY);
  return users || [];
}

export function getUserById(userId: string): User | undefined {
  const users = getAllUsers();
  return users.find((user) => user.id === userId);
}

export function getUserByEmail(email: string): User | undefined {
  const users = getAllUsers();
  return users.find((user) => user.email === email);
}

export function createUser(user: Omit<User, 'id' | 'createdEvents' | 'joinedEvents'>): User {
  const users = getAllUsers();


  if (getUserByEmail(user.email)) {
    throw new Error('Email already taken');
  }

  const newUser: User = {
    ...user,
    id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    createdEvents: [],
    joinedEvents: [],
  };

  users.push(newUser);
  storageService.setObject(USERS_STORAGE_KEY, users);

  return newUser;
}

export function updateUser(userId: string, updates: Partial<User>): User {
  const users = getAllUsers();
  const userIndex = users.findIndex((user) => user.id === userId);

  if (userIndex === -1) {
    throw new Error('User not found');
  }


  if (updates.email && updates.email !== users[userIndex].email) {
    if (getUserByEmail(updates.email)) {
      throw new Error('Email already taken');
    }
  }

  users[userIndex] = { ...users[userIndex], ...updates };
  storageService.setObject(USERS_STORAGE_KEY, users);

  return users[userIndex];
}

export function deleteUser(userId: string): void {
  const users = getAllUsers();
  const filteredUsers = users.filter((user) => user.id !== userId);
  storageService.setObject(USERS_STORAGE_KEY, filteredUsers);
}

export function authenticateUser(email: string, password: string): User | null {
  const user = getUserByEmail(email);

  if (user && user.password === password) {

    storageService.setObject(CURRENT_USER_KEY, user);
    return user;
  }

  return null;
}

export function getCurrentUser(): User | null {
  const user = storageService.getObject<User>(CURRENT_USER_KEY);
  return user || null;
}

export function setCurrentUser(user: User | null): void {
  if (user) {
    storageService.setObject(CURRENT_USER_KEY, user);
  } else {
    storageService.remove(CURRENT_USER_KEY);
  }
}

export function addCreatedEventToUser(userId: string, eventId: string): void {
  const user = getUserById(userId);
  if (user) {
    if (!user.createdEvents.includes(eventId)) {
      user.createdEvents.push(eventId);
      updateUser(userId, { createdEvents: user.createdEvents });
    }
  }
}

export function addJoinedEventToUser(userId: string, eventId: string): void {
  const user = getUserById(userId);
  if (user) {
    if (!user.joinedEvents.includes(eventId)) {
      user.joinedEvents.push(eventId);
      updateUser(userId, { joinedEvents: user.joinedEvents });
    }
  }
}

export function removeJoinedEventFromUser(userId: string, eventId: string): void {
  const user = getUserById(userId);
  if (user) {
    user.joinedEvents = user.joinedEvents.filter((id) => id !== eventId);
    updateUser(userId, { joinedEvents: user.joinedEvents });
  }
}
