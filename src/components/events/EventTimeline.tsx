'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Event } from '@/types';
import { EventCard } from './EventCard';
import { filterEventsByStatus, groupEventsByQuarter } from '@/utils/dateUtils';
import { QUARTERS } from '@/utils/constants';

interface EventTimelineProps {
  events: Event[];
  favorites: Set<string>;
  onToggleFavorite: (eventId: string) => void;
  onEventClick: (event: Event) => void;
}

export function EventTimeline({ events, favorites, onToggleFavorite, onEventClick }: EventTimelineProps) {
  const [showEnded, setShowEnded] = useState(false);

  const { upcoming, ended } = filterEventsByStatus(events, true);
  const upcomingByQuarter = groupEventsByQuarter(upcoming);

  return (
    <div className="space-y-6">
      {/* Ended Events Section */}
      {ended.length > 0 && (
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
          <button
            onClick={() => setShowEnded(!showEnded)}
            className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-800 flex items-center justify-between hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <div>
              <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                已结束的事件
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {ended.length} 个事件已结束
              </p>
            </div>
            {showEnded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>

          {showEnded && (
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ended.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  isFavorite={favorites.has(event.id)}
                  onToggleFavorite={() => onToggleFavorite(event.id)}
                  onClick={() => onEventClick(event)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Upcoming Events by Quarter */}
      {[1, 2, 3, 4].map((quarter) => {
        const quarterEvents = upcomingByQuarter.get(quarter);
        if (!quarterEvents || quarterEvents.length === 0) return null;

        return (
          <div key={quarter} className="space-y-4">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {QUARTERS[quarter - 1].name}
              </h2>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                ({quarterEvents.length} 个事件)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {quarterEvents.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  isFavorite={favorites.has(event.id)}
                  onToggleFavorite={() => onToggleFavorite(event.id)}
                  onClick={() => onEventClick(event)}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
