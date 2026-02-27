import { useEffect, useState } from 'react';
import { getDaysRemaining, getWeeksRemaining, getEventStatus } from '@/utils/dateUtils';
import { EventStatus } from '@/types';

export function useCountdown(eventDate: Date) {
  const [daysRemaining, setDaysRemaining] = useState(() => getDaysRemaining(eventDate));
  const [weeksRemaining, setWeeksRemaining] = useState(() => getWeeksRemaining(daysRemaining));
  const [status, setStatus] = useState<EventStatus>(() => getEventStatus(eventDate));

  useEffect(() => {
    const timer = setInterval(() => {
      const newDaysRemaining = getDaysRemaining(eventDate);
      setDaysRemaining(newDaysRemaining);
      setWeeksRemaining(getWeeksRemaining(newDaysRemaining));
      setStatus(getEventStatus(eventDate));
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, [eventDate]);

  return { daysRemaining, weeksRemaining, status };
}
