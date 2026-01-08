

import { useEffect } from 'react';
import { useJoinRequestsStore } from '@/src/application/store/join-requests-store';
import {
  getAllJoinRequests,
  getJoinRequestsByEventId,
  createJoinRequest,
  cancelJoinRequest,
  acceptJoinRequest,
  rejectJoinRequest,
  expireAllPendingRequests,
} from '../services/join-request-service';
import { JoinRequest } from '@/src/shared/types';
import { useEventsStore } from '@/src/application/store/events-store';
import { getAllEvents } from '@/src/features/events/services/event-service';

export function useJoinRequests() {
  const {
    joinRequests,
    setJoinRequests,
    addJoinRequest,
    updateJoinRequest,
    removeJoinRequest,
  } = useJoinRequestsStore();
  const { setEvents } = useEventsStore();


  useEffect(() => {
    const loadJoinRequests = () => {
      const storedRequests = getAllJoinRequests();
      setJoinRequests(storedRequests);


      expireAllPendingRequests();
    };
    loadJoinRequests();
  }, [setJoinRequests]);

  const handleCreateJoinRequest = (eventId: string, userId: string) => {
    try {
      const newRequest = createJoinRequest(eventId, userId);
      addJoinRequest(newRequest);
      return { success: true, request: newRequest };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  const handleCancelJoinRequest = (requestId: string) => {
    try {
      const updatedRequest = cancelJoinRequest(requestId);
      updateJoinRequest(requestId, { status: 'cancelled' });
      return { success: true, request: updatedRequest };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  const handleAcceptJoinRequest = (requestId: string) => {
    try {
      const updatedRequest = acceptJoinRequest(requestId);
      updateJoinRequest(requestId, { status: 'accepted' });


      const events = getAllEvents();
      setEvents(events);

      return { success: true, request: updatedRequest };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  const handleRejectJoinRequest = (requestId: string) => {
    try {
      const updatedRequest = rejectJoinRequest(requestId);
      updateJoinRequest(requestId, { status: 'rejected' });
      return { success: true, request: updatedRequest };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  const getRequestsByEventId = (eventId: string) => {
    return getJoinRequestsByEventId(eventId);
  };

  return {
    joinRequests,
    createJoinRequest: handleCreateJoinRequest,
    cancelJoinRequest: handleCancelJoinRequest,
    acceptJoinRequest: handleAcceptJoinRequest,
    rejectJoinRequest: handleRejectJoinRequest,
    getRequestsByEventId,
    refreshJoinRequests: () => {
      const storedRequests = getAllJoinRequests();
      setJoinRequests(storedRequests);
    },
  };
}
