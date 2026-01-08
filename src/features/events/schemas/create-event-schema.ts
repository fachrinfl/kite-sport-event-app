

import { z } from 'zod';

export const createEventSchema = z
  .object({
    title: z.string().min(1, 'Event title is required'),
    sportType: z.string().min(1, 'Sport type is required'),
    location: z.string().min(1, 'Location is required'),
    description: z.string().optional(),
    startDate: z.date({ required_error: 'Start date is required' }),
    startTime: z.date({ required_error: 'Start time is required' }),
    endDate: z.date().optional().nullable(),
    endTime: z.date().optional().nullable(),
    maxPlayers: z
      .string()
      .min(1, 'Max players is required')
      .refine((val) => !isNaN(Number(val)) && Number(val) >= 1, {
        message: 'Max players must be at least 1',
      }),
  })
  .refine(
    (data) => {
      if (!data.endDate || !data.endTime) return true;
      const start = new Date(data.startDate);
      start.setHours(data.startTime.getHours());
      start.setMinutes(data.startTime.getMinutes());
      const end = new Date(data.endDate);
      end.setHours(data.endTime.getHours());
      end.setMinutes(data.endTime.getMinutes());
      return end > start;
    },
    {
      message: 'End time must be after start time',
      path: ['endTime'],
    }
  )
  .refine(
    (data) => {
      const combinedStart = new Date(data.startDate);
      combinedStart.setHours(data.startTime.getHours());
      combinedStart.setMinutes(data.startTime.getMinutes());
      combinedStart.setSeconds(0);
      combinedStart.setMilliseconds(0);
      return combinedStart > new Date();
    },
    {
      message: 'Start time must be in the future',
      path: ['startDate'],
    }
  );

export type CreateEventFormData = z.infer<typeof createEventSchema>;
