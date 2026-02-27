export type EventType = 'holiday' | 'exam' | 'custom';

export type EventStatus = 'upcoming' | 'urgent' | 'ended';

export interface Event {
  id: string;
  name: string;
  type: EventType;
  date: Date;
  endDate?: Date;
  duration?: string; // e.g., "放假3天"
  description?: string;
  category?: string; // e.g., "教师资格", "CPA", "司法考试"
  subCategory?: string; // e.g., "国考", "省考", "市考"
  quarter: number; // 1-4
  icon?: string; // emoji icon
  quote?: string; // motivational quote
  officialUrl?: string; // official website URL
  provinces?: string[]; // for civil service exams
  cities?: string[]; // for city-level civil service exams
}

export interface EventCardData {
  event: Event;
  daysRemaining: number;
  weeksRemaining: number;
  status: EventStatus;
  isFavorite: boolean;
}

export type FilterType = 'all' | 'holiday' | 'exam' | 'civil-service' | 'custom';
export type SortType = 'date' | 'name';

export interface FilterState {
  type: FilterType;
  search: string;
  showFavoritesOnly: boolean;
  showEnded: boolean;
  category?: string;
  subCategory?: string;
  province?: string;
  city?: string;
}

export interface ThemeState {
  isDark: boolean;
}

export interface UserEvent extends Event {
  customType?: 'birthday' | 'anniversary' | 'goal' | 'other';
  repeat?: 'none' | 'yearly';
  reminder?: 'none' | '1day' | '3days' | '1week';
  note?: string;
  isCustom?: true;
}
