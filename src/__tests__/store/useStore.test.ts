import { act, renderHook } from '@testing-library/react';
import { useStore } from '@/store/useStore';
import { UserEvent } from '@/types';

describe('useStore', () => {
  // Reset store before each test
  beforeEach(() => {
    const { result } = renderHook(() => useStore());
    act(() => {
      result.current.favorites = new Set();
      result.current.customEvents = [];
      result.current.type = 'all';
      result.current.search = '';
      result.current.showFavoritesOnly = false;
      result.current.isDark = false;
    });
    localStorage.clear();
  });

  describe('Filter State', () => {
    it('should have default filter values', () => {
      const { result } = renderHook(() => useStore());

      expect(result.current.type).toBe('all');
      expect(result.current.search).toBe('');
      expect(result.current.showFavoritesOnly).toBe(false);
    });

    it('should update filter state with setFilter', () => {
      const { result } = renderHook(() => useStore());

      act(() => {
        result.current.setFilter({ type: 'exam', search: 'CPA' });
      });

      expect(result.current.type).toBe('exam');
      expect(result.current.search).toBe('CPA');
    });

    it('should preserve existing state when updating partial filter', () => {
      const { result } = renderHook(() => useStore());

      act(() => {
        result.current.setFilter({ type: 'holiday' });
      });

      expect(result.current.type).toBe('holiday');
      expect(result.current.search).toBe('');

      act(() => {
        result.current.setFilter({ search: '春节' });
      });

      expect(result.current.type).toBe('holiday');
      expect(result.current.search).toBe('春节');
    });
  });

  describe('Theme State', () => {
    it('should have default light theme', () => {
      const { result } = renderHook(() => useStore());

      expect(result.current.isDark).toBe(false);
    });

    it('should toggle theme', () => {
      const { result } = renderHook(() => useStore());

      act(() => {
        result.current.toggleTheme();
      });

      expect(result.current.isDark).toBe(true);

      act(() => {
        result.current.toggleTheme();
      });

      expect(result.current.isDark).toBe(false);
    });
  });

  describe('Favorites', () => {
    it('should start with empty favorites', () => {
      const { result } = renderHook(() => useStore());

      expect(result.current.favorites.size).toBe(0);
    });

    it('should add favorite', () => {
      const { result } = renderHook(() => useStore());

      act(() => {
        result.current.toggleFavorite('event-1');
      });

      expect(result.current.favorites.has('event-1')).toBe(true);
    });

    it('should remove favorite', () => {
      const { result } = renderHook(() => useStore());

      act(() => {
        result.current.toggleFavorite('event-1');
      });

      expect(result.current.favorites.has('event-1')).toBe(true);

      act(() => {
        result.current.toggleFavorite('event-1');
      });

      expect(result.current.favorites.has('event-1')).toBe(false);
    });

    it('should handle multiple favorites', () => {
      const { result } = renderHook(() => useStore());

      act(() => {
        result.current.toggleFavorite('event-1');
        result.current.toggleFavorite('event-2');
        result.current.toggleFavorite('event-3');
      });

      expect(result.current.favorites.size).toBe(3);
      expect(result.current.favorites.has('event-1')).toBe(true);
      expect(result.current.favorites.has('event-2')).toBe(true);
      expect(result.current.favorites.has('event-3')).toBe(true);
    });
  });

  describe('Custom Events', () => {
    const mockEvent: UserEvent = {
      id: 'custom-1',
      name: 'Test Event',
      type: 'custom',
      date: new Date('2026-07-01'),
      quarter: 3,
      customType: 'birthday',
      repeat: 'yearly',
      reminder: '1day',
      note: 'Test note',
      isCustom: true,
    };

    it('should start with empty custom events', () => {
      const { result } = renderHook(() => useStore());

      expect(result.current.customEvents).toHaveLength(0);
    });

    it('should add custom event', () => {
      const { result } = renderHook(() => useStore());

      act(() => {
        result.current.addCustomEvent(mockEvent);
      });

      expect(result.current.customEvents).toHaveLength(1);
      expect(result.current.customEvents[0].name).toBe('Test Event');
    });

    it('should update custom event', () => {
      const { result } = renderHook(() => useStore());

      act(() => {
        result.current.addCustomEvent(mockEvent);
      });

      const updatedEvent: UserEvent = {
        ...mockEvent,
        name: 'Updated Event',
      };

      act(() => {
        result.current.updateCustomEvent('custom-1', updatedEvent);
      });

      expect(result.current.customEvents[0].name).toBe('Updated Event');
    });

    it('should delete custom event', () => {
      const { result } = renderHook(() => useStore());

      act(() => {
        result.current.addCustomEvent(mockEvent);
      });

      expect(result.current.customEvents).toHaveLength(1);

      act(() => {
        result.current.deleteCustomEvent('custom-1');
      });

      expect(result.current.customEvents).toHaveLength(0);
    });

    it('should not affect other events when deleting', () => {
      const { result } = renderHook(() => useStore());

      const event1: UserEvent = { ...mockEvent, id: 'custom-1', name: 'Event 1' };
      const event2: UserEvent = { ...mockEvent, id: 'custom-2', name: 'Event 2' };

      act(() => {
        result.current.addCustomEvent(event1);
        result.current.addCustomEvent(event2);
      });

      expect(result.current.customEvents).toHaveLength(2);

      act(() => {
        result.current.deleteCustomEvent('custom-1');
      });

      expect(result.current.customEvents).toHaveLength(1);
      expect(result.current.customEvents[0].name).toBe('Event 2');
    });
  });

  describe('Persistence', () => {
    it('should persist favorites to localStorage', () => {
      const { result } = renderHook(() => useStore());

      act(() => {
        result.current.toggleFavorite('event-1');
      });

      // Check localStorage was updated
      const stored = localStorage.getItem('timeline-storage');
      expect(stored).toBeTruthy();
      if (stored) {
        const parsed = JSON.parse(stored);
        expect(parsed.state.favorites).toContain('event-1');
      }
    });

    it('should persist theme preference', () => {
      const { result } = renderHook(() => useStore());

      act(() => {
        result.current.toggleTheme();
      });

      const stored = localStorage.getItem('timeline-storage');
      expect(stored).toBeTruthy();
      if (stored) {
        const parsed = JSON.parse(stored);
        expect(parsed.state.isDark).toBe(true);
      }
    });
  });
});
