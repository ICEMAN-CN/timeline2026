import {
  getDaysRemaining,
  getWeeksRemaining,
  getEventStatus,
  getQuarter,
  formatDate,
  formatMonthDay,
  formatDateRange,
  getEventDuration,
  getAnnualProgress,
  sortEventsByDate,
  filterEventsByStatus,
  groupEventsByQuarter,
} from '@/utils/dateUtils';
import { Event } from '@/types';

// Mock current date for consistent testing
const mockDate = new Date('2026-06-15T12:00:00Z');
const realDate = Date;

beforeAll(() => {
  global.Date = class extends realDate {
    constructor(date?: string | number | Date) {
      if (date) {
        super(date);
      } else {
        super(mockDate);
      }
    }
    static now() {
      return mockDate.getTime();
    }
  } as DateConstructor;
});

afterAll(() => {
  global.Date = realDate;
});

describe('getDaysRemaining', () => {
  it('should return positive days for future dates', () => {
    const futureDate = new Date('2026-06-20');
    expect(getDaysRemaining(futureDate)).toBe(5);
  });

  it('should return negative days for past dates', () => {
    const pastDate = new Date('2026-06-10');
    expect(getDaysRemaining(pastDate)).toBeLessThan(0);
  });

  it('should return 0 for today', () => {
    const today = new Date('2026-06-15');
    expect(getDaysRemaining(today)).toBe(0);
  });

  it('should handle dates at year boundary', () => {
    const nextYear = new Date('2027-01-01');
    const days = getDaysRemaining(nextYear);
    expect(days).toBeGreaterThan(0);
  });
});

describe('getWeeksRemaining', () => {
  it('should return correct weeks for given days', () => {
    expect(getWeeksRemaining(14)).toBe(2);
    expect(getWeeksRemaining(7)).toBe(1);
    expect(getWeeksRemaining(6)).toBe(0);
    expect(getWeeksRemaining(0)).toBe(0);
  });

  it('should handle negative days', () => {
    expect(getWeeksRemaining(-7)).toBe(-1);
    expect(getWeeksRemaining(-1)).toBe(-1); // Math.floor(-1/7) = Math.floor(-0.142) = -1
  });
});

describe('getEventStatus', () => {
  it('should return "urgent" for events within 7 days', () => {
    const urgentDate = new Date('2026-06-18'); // 3 days from mock date
    expect(getEventStatus(urgentDate)).toBe('urgent');
  });

  it('should return "upcoming" for events more than 7 days away', () => {
    const upcomingDate = new Date('2026-06-30'); // 15 days from mock date
    expect(getEventStatus(upcomingDate)).toBe('upcoming');
  });

  it('should return "ended" for past events', () => {
    const pastDate = new Date('2026-06-10');
    expect(getEventStatus(pastDate)).toBe('ended');
  });

  it('should return "urgent" for today (0 days remaining)', () => {
    const today = new Date('2026-06-15');
    expect(getEventStatus(today)).toBe('urgent');
  });
});

describe('getQuarter', () => {
  it('should return correct quarter for each month', () => {
    expect(getQuarter(new Date('2026-01-15'))).toBe(1);
    expect(getQuarter(new Date('2026-03-15'))).toBe(1);
    expect(getQuarter(new Date('2026-04-15'))).toBe(2);
    expect(getQuarter(new Date('2026-06-15'))).toBe(2);
    expect(getQuarter(new Date('2026-07-15'))).toBe(3);
    expect(getQuarter(new Date('2026-09-15'))).toBe(3);
    expect(getQuarter(new Date('2026-10-15'))).toBe(4);
    expect(getQuarter(new Date('2026-12-15'))).toBe(4);
  });
});

describe('formatDate', () => {
  it('should format date in Chinese format', () => {
    const date = new Date('2026-06-15');
    expect(formatDate(date)).toBe('6月15日');
  });

  it('should handle single digit month and day', () => {
    const date = new Date('2026-01-05');
    expect(formatDate(date)).toBe('1月5日');
  });
});

describe('formatMonthDay', () => {
  it('should format date as month and day', () => {
    const date = new Date('2026-06-15');
    expect(formatMonthDay(date)).toBe('6月15日');
  });
});

describe('formatDateRange', () => {
  it('should return single date when no end date', () => {
    const startDate = new Date('2026-06-15');
    expect(formatDateRange(startDate)).toBe('6月15日');
  });

  it('should format same month range', () => {
    const startDate = new Date('2026-06-15');
    const endDate = new Date('2026-06-20');
    expect(formatDateRange(startDate, endDate)).toBe('6月15日 - 20日');
  });

  it('should format different month range in same year', () => {
    const startDate = new Date('2026-06-15');
    const endDate = new Date('2026-07-20');
    expect(formatDateRange(startDate, endDate)).toBe('6月15日 - 7月20日');
  });

  it('should format different year range', () => {
    const startDate = new Date('2026-12-25');
    const endDate = new Date('2027-01-05');
    expect(formatDateRange(startDate, endDate)).toBe('2026年12月25日 - 2027年1月5日');
  });
});

describe('getEventDuration', () => {
  it('should return 1 for single day event', () => {
    const date = new Date('2026-06-15');
    expect(getEventDuration(date)).toBe(1);
  });

  it('should return correct duration for multi-day event', () => {
    const startDate = new Date('2026-06-15');
    const endDate = new Date('2026-06-17');
    expect(getEventDuration(startDate, endDate)).toBe(3);
  });

  it('should handle same start and end date', () => {
    const date = new Date('2026-06-15');
    expect(getEventDuration(date, date)).toBe(1);
  });
});

describe('getAnnualProgress', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-06-15'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should return a number between 0 and 100', () => {
    const progress = getAnnualProgress();
    expect(progress).toBeGreaterThanOrEqual(0);
    expect(progress).toBeLessThanOrEqual(100);
  });

  it('should return approximately 45% for mid-June 2026', () => {
    const progress = getAnnualProgress();
    expect(progress).toBeGreaterThan(40);
    expect(progress).toBeLessThan(50);
  });
});

describe('sortEventsByDate', () => {
  const createMockEvent = (id: string, dateStr: string): Event => ({
    id,
    name: `Event ${id}`,
    type: 'exam',
    date: new Date(dateStr),
    quarter: 1,
  });

  it('should sort events by date ascending', () => {
    const events = [
      createMockEvent('3', '2026-06-20'),
      createMockEvent('1', '2026-06-10'),
      createMockEvent('2', '2026-06-15'),
    ];

    const sorted = sortEventsByDate(events);

    expect(sorted[0].id).toBe('1');
    expect(sorted[1].id).toBe('2');
    expect(sorted[2].id).toBe('3');
  });

  it('should not modify original array', () => {
    const events = [
      createMockEvent('2', '2026-06-20'),
      createMockEvent('1', '2026-06-10'),
    ];

    sortEventsByDate(events);

    expect(events[0].id).toBe('2');
    expect(events[1].id).toBe('1');
  });

  it('should handle empty array', () => {
    expect(sortEventsByDate([])).toEqual([]);
  });

  it('should handle single event', () => {
    const events = [createMockEvent('1', '2026-06-15')];
    expect(sortEventsByDate(events)).toHaveLength(1);
  });
});

describe('filterEventsByStatus', () => {
  const createMockEvent = (id: string, dateStr: string): Event => ({
    id,
    name: `Event ${id}`,
    type: 'exam',
    date: new Date(dateStr),
    quarter: 1,
  });

  it('should separate upcoming and ended events', () => {
    const events = [
      createMockEvent('1', '2026-06-10'), // ended
      createMockEvent('2', '2026-06-20'), // upcoming
      createMockEvent('3', '2026-06-25'), // upcoming
    ];

    const { upcoming, ended } = filterEventsByStatus(events, true);

    expect(upcoming).toHaveLength(2);
    expect(ended).toHaveLength(1);
  });

  it('should return all as upcoming when all are future', () => {
    const events = [
      createMockEvent('1', '2026-07-01'),
      createMockEvent('2', '2026-08-01'),
    ];

    const { upcoming, ended } = filterEventsByStatus(events, true);

    expect(upcoming).toHaveLength(2);
    expect(ended).toHaveLength(0);
  });

  it('should return all as ended when all are past', () => {
    const events = [
      createMockEvent('1', '2026-01-01'),
      createMockEvent('2', '2026-02-01'),
    ];

    const { upcoming, ended } = filterEventsByStatus(events, true);

    expect(upcoming).toHaveLength(0);
    expect(ended).toHaveLength(2);
  });
});

describe('groupEventsByQuarter', () => {
  const createMockEvent = (id: string, quarter: number): Event => ({
    id,
    name: `Event ${id}`,
    type: 'exam',
    date: new Date('2026-01-01'),
    quarter,
  });

  it('should group events by quarter', () => {
    const events = [
      createMockEvent('1', 1),
      createMockEvent('2', 1),
      createMockEvent('3', 2),
      createMockEvent('4', 4),
    ];

    const groups = groupEventsByQuarter(events);

    expect(groups.get(1)).toHaveLength(2);
    expect(groups.get(2)).toHaveLength(1);
    expect(groups.get(3)).toBeUndefined();
    expect(groups.get(4)).toHaveLength(1);
  });

  it('should handle empty array', () => {
    const groups = groupEventsByQuarter([]);
    expect(groups.size).toBe(0);
  });
});
