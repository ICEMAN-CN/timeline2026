# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

TimeLine 2026 is a Next.js 14 application for tracking 2026 countdown events including Chinese holidays and professional exams. Built with TypeScript, Tailwind CSS, Zustand state management, and Framer Motion animations.

## Commands

```bash
# Development
npm run dev          # Start dev server on localhost:3000

# Build & Production
npm run build        # Build for production
npm run start        # Start production server

# Quality
npm run lint         # Run ESLint
npm run lint -- --fix # Auto-fix lint issues

# Testing
npm test             # Run Jest tests
npm run test:coverage # Run tests with coverage report (target: 80%+)
```

## Architecture

### Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS with dark mode support via `class` strategy
- **State**: Zustand with localStorage persistence
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Dates**: date-fns

### Key Patterns

**Path Alias**: `@/*` maps to `./src/*`

**State Management** (`src/store/useStore.ts`):
- Single Zustand store with localStorage persistence
- Handles: filters, favorites, theme (dark/light), custom events
- Storage key: `timeline-storage`
- Uses safe localStorage wrapper for SSR compatibility

**Dark Mode**: Toggle `dark` class on `<html>` element. System preference detection in `initializeTheme()`.

**Event Types** (`src/types/index.ts`):
- `Event`: Base type for holidays, exams
- `UserEvent`: Extends Event with custom fields (repeat, reminder, note)
- `EventStatus`: 'upcoming' | 'urgent' | 'ended'

### Data Flow

1. Static data in `src/data/` (holidays.ts, exams.ts)
2. Custom events stored in Zustand (localStorage)
3. Combined and filtered in `src/app/page.tsx`
4. Rendered via `EventTimeline` → `EventCard` components

### Component Structure

```
src/
├── app/page.tsx           # Main page - combines all events, applies filters
├── store/useStore.ts      # Global state (filters, favorites, theme, custom events)
├── types/index.ts         # TypeScript interfaces
├── utils/dateUtils.ts     # Date calculations
├── components/
│   ├── layout/            # Header, Footer, ThemeWrapper
│   ├── events/            # EventCard, EventTimeline, EventFilters
│   ├── common/            # ProgressBar, SearchInput, StatusBadge, CountdownNumber
│   └── modals/            # EventDetailModal, AddEventModal
└── data/                  # Static holiday/exam data
```

## Development Notes

### Adding New Events
Edit `src/data/holidays.ts` or `src/data/exams.ts`. Each event needs: `id`, `name`, `type`, `date`, `quarter`.

### Feature Development Workflow
This project uses a feature-driven development approach:
1. Features tracked in `feature_list.json` with test cases
2. Only modify `passes: false` → `passes: true` in feature_list.json
3. Never edit test descriptions (immutable)

### Commit Convention
```
<type>(<scope>): <description>

Types: feat, fix, refactor, style, docs, test, chore
Example: feat(events): add event card component
```

### Quality Gates
Before each commit:
- `npm run lint` passes
- `npm run build` succeeds
- `npm test` passes with 80%+ coverage
