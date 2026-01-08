

import { create } from 'zustand';
import { JoinRequest } from '@/src/shared/types';

interface JoinRequestsState {
  joinRequests: JoinRequest[];
  setJoinRequests: (requests: JoinRequest[]) => void;
  addJoinRequest: (request: JoinRequest) => void;
  updateJoinRequest: (requestId: string, updates: Partial<JoinRequest>) => void;
  removeJoinRequest: (requestId: string) => void;
  getJoinRequestById: (requestId: string) => JoinRequest | undefined;
  getJoinRequestsByEventId: (eventId: string) => JoinRequest[];
  getJoinRequestsByUserId: (userId: string) => JoinRequest[];
  getActiveJoinRequest: (eventId: string, userId: string) => JoinRequest | undefined;
}

export const useJoinRequestsStore = create<JoinRequestsState>((set, get) => ({
  joinRequests: [],
  setJoinRequests: (requests) => set({ joinRequests: requests }),
  addJoinRequest: (request) =>
    set((state) => ({
      joinRequests: [...state.joinRequests, request],
    })),
  updateJoinRequest: (requestId, updates) =>
    set((state) => ({
      joinRequests: state.joinRequests.map((request) =>
        request.id === requestId ? { ...request, ...updates } : request
      ),
    })),
  removeJoinRequest: (requestId) =>
    set((state) => ({
      joinRequests: state.joinRequests.filter((request) => request.id !== requestId),
    })),
  getJoinRequestById: (requestId) => {
    return get().joinRequests.find((request) => request.id === requestId);
  },
  getJoinRequestsByEventId: (eventId) => {
    return get().joinRequests.filter((request) => request.eventId === eventId);
  },
  getJoinRequestsByUserId: (userId) => {
    return get().joinRequests.filter((request) => request.userId === userId);
  },
  getActiveJoinRequest: (eventId, userId) => {
    return get().joinRequests.find(
      (request) =>
        request.eventId === eventId &&
        request.userId === userId &&
        (request.status === 'pending' || request.status === 'accepted')
    );
  },
}));
