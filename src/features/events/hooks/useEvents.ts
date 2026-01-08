import { useCallback, useEffect, useMemo } from 'react';
import { useEventsStore } from '@/src/application/store/events-store';
import {
  getAllEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} from '../services/event-service';
import { filterUpcomingEvents } from '@/src/shared/utils/helpers/event-helpers';
import { Event } from '@/src/shared/types';

export function useEvents() {
  const { events, setEvents, addEvent, updateEvent: updateEventStore, removeEvent } = useEventsStore();

  const refreshEvents = useCallback(() => {
    const storedEvents = getAllEvents();
    setEvents(storedEvents);
  }, [setEvents]);

  useEffect(() => {
    refreshEvents();
  }, [refreshEvents]);

  const handleCreateEvent = (eventData: Omit<Event, 'id' | 'createdAt' | 'status'>) => {
    try {
      const newEvent = createEvent(eventData);
      addEvent(newEvent);
      return { success: true, event: newEvent };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  const handleUpdateEvent = (eventId: string, updates: Partial<Event>) => {
    try {
      const updatedEvent = updateEvent(eventId, updates);
      updateEventStore(eventId, updates);
      return { success: true, event: updatedEvent };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  const handleDeleteEvent = (eventId: string) => {
    try {
      deleteEvent(eventId);
      removeEvent(eventId);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  const upcomingEvents = useMemo(() => {
    return filterUpcomingEvents(events);
  }, [events]);

  return {
    events,
    upcomingEvents,
    createEvent: handleCreateEvent,
    updateEvent: handleUpdateEvent,
    deleteEvent: handleDeleteEvent,
    refreshEvents,
  };
}
