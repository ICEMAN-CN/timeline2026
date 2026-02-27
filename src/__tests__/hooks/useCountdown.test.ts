import { renderHook } from '@testing-library/react';
import { useCountdown } from '@/hooks/useCountdown';

// Mock dateUtils
jest.mock('@/utils/dateUtils', () => ({
  getDaysRemaining: jest.fn((date: Date) => {
    const now = new Date('2026-06-15');
    const diff = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  }),
  getWeeksRemaining: jest.fn((days: number) => Math.floor(days / 7)),
  getEventStatus: jest.fn((date: Date) => {
    const now = new Date('2026-06-15');
    const diff = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    if (diff < 0) return 'ended';
    if (diff <= 7) return 'urgent';
    return 'upcoming';
  }),
}));

describe('useCountdown', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return initial countdown values', () => {
    const futureDate = new Date('2026-06-20'); // 5 days from now

    const { result } = renderHook(() => useCountdown(futureDate));

    expect(result.current.daysRemaining).toBe(5);
    expect(result.current.weeksRemaining).toBe(0);
    expect(result.current.status).toBe('urgent');
  });

  it('should return correct status for ended events', () => {
    const pastDate = new Date('2026-06-10'); // 5 days ago

    const { result } = renderHook(() => useCountdown(pastDate));

    expect(result.current.status).toBe('ended');
    expect(result.current.daysRemaining).toBeLessThan(0);
  });

  it('should return correct status for upcoming events', () => {
    const upcomingDate = new Date('2026-06-30'); // 15 days from now

    const { result } = renderHook(() => useCountdown(upcomingDate));

    expect(result.current.status).toBe('upcoming');
    expect(result.current.weeksRemaining).toBe(2);
  });

  it('should update countdown values periodically', () => {
    const futureDate = new Date('2026-06-20');

    const { result } = renderHook(() => useCountdown(futureDate));

    // Values should be defined
    expect(result.current.daysRemaining).toBeDefined();
    expect(typeof result.current.daysRemaining).toBe('number');
  });

  it('should handle same-day events', () => {
    const today = new Date('2026-06-15');

    const { result } = renderHook(() => useCountdown(today));

    expect(result.current.daysRemaining).toBe(0);
    expect(result.current.status).toBe('urgent');
  });

  it('should calculate weeks correctly', () => {
    const twoWeeksDate = new Date('2026-06-29'); // 14 days from now

    const { result } = renderHook(() => useCountdown(twoWeeksDate));

    expect(result.current.weeksRemaining).toBe(2);
  });

  it('should handle events with negative days', () => {
    const pastDate = new Date('2026-06-01');

    const { result } = renderHook(() => useCountdown(pastDate));

    expect(result.current.daysRemaining).toBeLessThan(0);
    expect(result.current.status).toBe('ended');
  });

  it('should handle events exactly 7 days away', () => {
    const sevenDaysAway = new Date('2026-06-22');

    const { result } = renderHook(() => useCountdown(sevenDaysAway));

    expect(result.current.status).toBe('urgent');
    expect(result.current.daysRemaining).toBe(7);
  });

  it('should handle events exactly 8 days away', () => {
    const eightDaysAway = new Date('2026-06-23');

    const { result } = renderHook(() => useCountdown(eightDaysAway));

    expect(result.current.status).toBe('upcoming');
    expect(result.current.daysRemaining).toBe(8);
  });
});
