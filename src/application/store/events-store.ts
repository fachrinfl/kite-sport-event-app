

import { create } from 'zustand';
import { Event } from '@/src/shared/types';

interface EventsState {
  events: Event[];
  setEvents: (events: Event[]) => void;
  addEvent: (event: Event) => void;
  updateEvent: (eventId: string, updates: Partial<Event>) => void;
  removeEvent: (eventId: string) => void;
  getEventById: (eventId: string) => Event | undefined;
  getUpcomingEvents: () => Event[];
}

export const useEventsStore = create<EventsState>((set, get) => ({
  events: [],
  setEvents: (events) => {
    set({ events: Array.isArray(events) ? [...events] : [] });
  },
  addEvent: (event) =>
    set((state) => ({
      events: [...state.events, event],
    })),
  updateEvent: (eventId, updates) =>
    set((state) => ({
      events: state.events.map((event) =>
        event.id === eventId ? { ...event, ...updates } : event
      ),
    })),
  removeEvent: (eventId) =>
    set((state) => ({
      events: state.events.filter((event) => event.id !== eventId),
    })),
  getEventById: (eventId) => {
    return get().events.find((event) => event.id === eventId);
  },
  getUpcomingEvents: () => {
    const now = new Date().toISOString();
    return get()
      .events.filter((event) => event.startTime > now)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  },
}));
