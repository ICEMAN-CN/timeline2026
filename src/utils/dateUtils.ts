import { Event, EventStatus } from '@/types';
import { URGENT_DAYS_THRESHOLD } from './constants';

export function getDaysRemaining(eventDate: Date): number {
  const now = new Date();
  // Reset time to midnight for accurate day calculation
  now.setHours(0, 0, 0, 0);
  const eventTime = new Date(eventDate);
  eventTime.setHours(0, 0, 0, 0);
  const diff = eventTime.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function getWeeksRemaining(days: number): number {
  return Math.floor(days / 7);
}

export function getEventStatus(eventDate: Date): EventStatus {
  const daysRemaining = getDaysRemaining(eventDate);

  if (daysRemaining < 0) {
    return 'ended';
  } else if (daysRemaining <= URGENT_DAYS_THRESHOLD) {
    return 'urgent';
  } else {
    return 'upcoming';
  }
}

export function getQuarter(date: Date): number {
  const month = date.getMonth() + 1;
  return Math.ceil(month / 3);
}

export function formatDate(date: Date): string {
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

export function formatMonthDay(date: Date): string {
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

export function formatDateRange(startDate: Date, endDate?: Date): string {
  if (!endDate) {
    return formatDate(startDate);
  }

  const startYear = startDate.getFullYear();
  const endYear = endDate.getFullYear();

  if (startYear !== endYear) {
    return `${startYear}年${startDate.getMonth() + 1}月${startDate.getDate()}日 - ${endYear}年${endDate.getMonth() + 1}月${endDate.getDate()}日`;
  }

  const startMonth = startDate.getMonth();
  const endMonth = endDate.getMonth();

  if (startMonth !== endMonth) {
    return `${startDate.getMonth() + 1}月${startDate.getDate()}日 - ${endDate.getMonth() + 1}月${endDate.getDate()}日`;
  }

  return `${startDate.getMonth() + 1}月${startDate.getDate()}日 - ${endDate.getDate()}日`;
}

export function getEventDuration(startDate: Date, endDate?: Date): number {
  if (!endDate) {
    return 1;
  }
  const diff = endDate.getTime() - startDate.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24)) + 1;
}

export function getAnnualProgress(): number {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const endOfYear = new Date(now.getFullYear(), 11, 31);
  const totalDays = (endOfYear.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24);

  // Guard against division by zero
  if (totalDays === 0) {
    return 0;
  }

  const daysPassed = (now.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24);
  const progress = Math.round((daysPassed / totalDays) * 100);

  // Ensure progress is within valid bounds
  return Math.max(0, Math.min(100, progress));
}

export function sortEventsByDate(events: Event[]): Event[] {
  return [...events].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateA - dateB;
  });
}

export function filterEventsByStatus(events: Event[], showEnded: boolean): {
  upcoming: Event[];
  ended: Event[];
} {
  const now = new Date();

  const upcoming = events.filter(event => new Date(event.date) >= now);
  const ended = events.filter(event => new Date(event.date) < now);

  return { upcoming, ended };
}

export function groupEventsByQuarter(events: Event[]): Map<number, Event[]> {
  const groups = new Map<number, Event[]>();

  events.forEach(event => {
    const quarter = event.quarter;
    if (!groups.has(quarter)) {
      groups.set(quarter, []);
    }
    groups.get(quarter)!.push(event);
  });

  return groups;
}
