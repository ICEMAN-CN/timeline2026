# Architecture Overview - TimeLine 2026

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Browser (Client)                         │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │   Pages     │  │  Components │  │      Zustand Store      │  │
│  │  (Next.js)  │──│   (React)   │──│  (State Management)     │  │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │
│         │                │                      │               │
│         ▼                ▼                      ▼               │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                    Hooks Layer                           │    │
│  │  useCountdown | useLocalStorage | useMediaQuery          │    │
│  └─────────────────────────────────────────────────────────┘    │
│         │                                                       │
│         ▼                                                       │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                   Utilities Layer                        │    │
│  │  dateUtils | constants | types                           │    │
│  └─────────────────────────────────────────────────────────┘    │
│         │                                                       │
│         ▼                                                       │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                     Data Layer                           │    │
│  │  holidays | exams | localStorage (custom events)         │    │
│  └─────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. Event Loading Flow
```
Static Data (holidays.ts, exams.ts)
           │
           ▼
    ┌──────────────┐
    │   useStore   │◄── localStorage (customEvents)
    └──────────────┘
           │
           ▼
    ┌──────────────┐
    │  page.tsx    │  ← Combines all events
    └──────────────┘
           │
           ▼
    ┌──────────────┐
    │ EventTimeline│  ← Groups by quarter
    └──────────────┘
           │
           ▼
    ┌──────────────┐
    │  EventCard   │  ← Displays individual event
    └──────────────┘
```

### 2. Filter Flow
```
User Interaction (click filter tab)
           │
           ▼
    ┌──────────────┐
    │ EventFilters │  ← Updates URL + Zustand
    └──────────────┘
           │
           ▼
    ┌──────────────┐
    │  useStore    │  ← setFilter({ type, search, ... })
    └──────────────┘
           │
           ▼
    ┌──────────────┐
    │  page.tsx    │  ← useMemo filters events
    └──────────────┘
           │
           ▼
    ┌──────────────┐
    │ EventTimeline│  ← Re-renders filtered list
    └──────────────┘
```

### 3. Theme Flow
```
User clicks theme toggle
           │
           ▼
    ┌──────────────┐
    │   Header     │  ← toggleTheme()
    └──────────────┘
           │
           ▼
    ┌──────────────┐
    │  useStore    │  ← isDark: !isDark (persisted)
    └──────────────┘
           │
           ▼
    ┌──────────────┐
    │  page.tsx    │  ← useEffect adds/removes 'dark' class
    └──────────────┘
```

## Key Components

### State Management (Zustand)

```typescript
interface AppState {
  // Filter state
  type: FilterType;
  search: string;
  showFavoritesOnly: boolean;

  // Theme state
  isDark: boolean;

  // User data
  favorites: Set<string>;
  customEvents: UserEvent[];

  // Actions
  toggleFavorite: (id: string) => void;
  setFilter: (filter: Partial<FilterState>) => void;
  toggleTheme: () => void;
  addCustomEvent: (event: UserEvent) => void;
  updateCustomEvent: (id: string, event: UserEvent) => void;
  deleteCustomEvent: (id: string) => void;
}
```

### Event Types

```typescript
type EventType = 'holiday' | 'exam' | 'custom';
type EventStatus = 'upcoming' | 'urgent' | 'ended';

interface Event {
  id: string;
  name: string;
  type: EventType;
  date: Date;
  quarter: number;
  // Optional fields...
}

interface UserEvent extends Event {
  customType?: 'birthday' | 'anniversary' | 'goal' | 'other';
  repeat?: 'none' | 'yearly';
  reminder?: 'none' | '1day' | '3days' | '1week';
  isCustom: true;
}
```

## Directory Structure Rationale

| Directory | Purpose |
|-----------|---------|
| `app/` | Next.js App Router pages and layouts |
| `components/common/` | Reusable UI components (no business logic) |
| `components/events/` | Event-specific components |
| `components/layout/` | Page structure components |
| `components/modals/` | Modal dialog components |
| `hooks/` | Custom React hooks |
| `store/` | Global state management |
| `data/` | Static data files |
| `types/` | TypeScript type definitions |
| `utils/` | Pure utility functions |
| `__tests__/` | Test files mirroring src structure |

## Testing Strategy

- **Unit Tests**: Utility functions, hooks, store
- **Component Tests**: UI components with mocked dependencies
- **Integration Tests**: (Future) Full page interactions

## Performance Considerations

1. **Memoization**: `useMemo` for expensive filtering/sorting
2. **Static Generation**: Next.js pre-renders pages
3. **Code Splitting**: Automatic by Next.js
4. **Lazy Loading**: Framer Motion animations
5. **LocalStorage**: Async-safe operations with error handling

## Security Considerations

1. **No sensitive data**: All data is user-local
2. **XSS Prevention**: React's automatic escaping
3. **Input Validation**: Form validation in AddEventModal
