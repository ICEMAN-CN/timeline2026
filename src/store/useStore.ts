import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { FilterState, ThemeState, UserEvent } from '@/types';

interface AppState extends FilterState, ThemeState {
  favorites: Set<string>;
  customEvents: UserEvent[];
  toggleFavorite: (eventId: string) => void;
  setFilter: (filter: Partial<FilterState>) => void;
  toggleTheme: () => void;
  initializeTheme: () => void;
  addCustomEvent: (event: UserEvent) => void;
  updateCustomEvent: (eventId: string, event: UserEvent) => void;
  deleteCustomEvent: (eventId: string) => void;
}

// Safe localStorage wrapper with error handling
const safeStorage = {
  getItem: (name: string): string | null => {
    try {
      if (typeof window === 'undefined') return null;
      return localStorage.getItem(name);
    } catch (error) {
      console.warn('Failed to read from localStorage:', error);
      return null;
    }
  },
  setItem: (name: string, value: string): void => {
    try {
      if (typeof window === 'undefined') return;
      localStorage.setItem(name, value);
    } catch (error) {
      console.warn('Failed to write to localStorage:', error);
    }
  },
  removeItem: (name: string): void => {
    try {
      if (typeof window === 'undefined') return;
      localStorage.removeItem(name);
    } catch (error) {
      console.warn('Failed to remove from localStorage:', error);
    }
  },
};

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // Filter state
      type: 'all',
      search: '',
      showFavoritesOnly: false,
      showEnded: true,

      // Theme state
      isDark: false,

      // Favorites
      favorites: new Set<string>(),

      // Custom events
      customEvents: [],

      // Actions
      toggleFavorite: (eventId: string) =>
        set((state) => {
          const newFavorites = new Set(state.favorites);
          if (newFavorites.has(eventId)) {
            newFavorites.delete(eventId);
          } else {
            newFavorites.add(eventId);
          }
          return { favorites: newFavorites };
        }),

      setFilter: (filter: Partial<FilterState>) =>
        set((state) => ({ ...state, ...filter })),

      toggleTheme: () =>
        set((state) => ({ isDark: !state.isDark })),

      initializeTheme: () =>
        set((state) => {
          // Only initialize if not already set in storage
          if (typeof window !== 'undefined') {
            const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            // Only use system preference if no user preference exists
            return { isDark: systemPrefersDark };
          }
          return {};
        }),

      addCustomEvent: (event: UserEvent) =>
        set((state) => ({
          customEvents: [...state.customEvents, event],
        })),

      updateCustomEvent: (eventId: string, updatedEvent: UserEvent) =>
        set((state) => ({
          customEvents: state.customEvents.map((e) =>
            e.id === eventId ? updatedEvent : e
          ),
        })),

      deleteCustomEvent: (eventId: string) =>
        set((state) => ({
          customEvents: state.customEvents.filter((e) => e.id !== eventId),
        })),
    }),
    {
      name: 'timeline-storage',
      storage: createJSONStorage(() => safeStorage),
      partialize: (state) => ({
        favorites: Array.from(state.favorites),
        customEvents: state.customEvents,
        isDark: state.isDark,
      }),
    }
  )
);
