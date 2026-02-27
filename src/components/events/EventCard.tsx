'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Calendar } from 'lucide-react';
import { Event, UserEvent } from '@/types';
import { useCountdown } from '@/hooks/useCountdown';
import { formatDate, formatMonthDay } from '@/utils/dateUtils';
import { CountdownNumber } from '@/components/common/CountdownNumber';
import { StatusBadge } from '@/components/common/StatusBadge';

interface EventCardProps {
  event: Event;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onClick: () => void;
}

export function EventCard({ event, isFavorite, onToggleFavorite, onClick }: EventCardProps) {
  const { daysRemaining, weeksRemaining, status } = useCountdown(event.date);

  const isUrgent = status === 'urgent';
  const isCustomEvent = event.type === 'custom';

  // Get icon based on event type
  const getEventIcon = () => {
    if (event.icon) return event.icon;
    if ('customType' in event) {
      const userEvent = event as UserEvent;
      if (userEvent.customType === 'birthday') return '🎂';
      if (userEvent.customType === 'anniversary') return '💕';
      if (userEvent.customType === 'goal') return '🎯';
      if (userEvent.customType === 'other') return '📌';
    }
    return '';
  };

  const eventIcon = getEventIcon();

  return (
    <motion.div
      whileHover={{ translateY: -4, transition: { duration: 0.2 } }}
      className={`relative bg-white dark:bg-gray-800 rounded-xl p-5 cursor-pointer transition-all duration-200 ${
        isUrgent ? 'border-2 border-red-500' : 'border border-gray-200 dark:border-gray-700'
      } ${
        status === 'ended' ? 'opacity-60' : ''
      } shadow-sm hover:shadow-md`}
      onClick={onClick}
    >
      {/* Fire icon for urgent events */}
      {isUrgent && (
        <div className="absolute top-2 left-2 text-2xl animate-pulse">🔥</div>
      )}

      {/* Custom event badge */}
      {isCustomEvent && (
        <div className="absolute top-2 left-2 px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs rounded-full font-medium">
          自定义
        </div>
      )}

      {/* Status badge */}
      <div className="absolute top-2 right-2">
        <StatusBadge status={status} quarter={event.quarter} />
      </div>

      {/* Favorite button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite();
        }}
        className={`absolute top-10 ${isCustomEvent ? 'left-12' : 'left-2'} z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 dark:bg-gray-700/80 hover:bg-white dark:hover:bg-gray-700 transition-all`}
      >
        <Heart
          className={`w-5 h-5 transition-colors ${
            isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400 hover:text-red-500'
          }`}
        />
      </button>

      {/* Event content */}
      <div className={`${isCustomEvent || isUrgent ? 'mt-14' : 'mt-10'}`}>
        {/* Event icon and name */}
        <div className="flex items-start gap-2 mb-3">
          {eventIcon && <span className="text-2xl">{eventIcon}</span>}
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2 flex-1">
            {event.name}
          </h3>
        </div>

        {/* Countdown */}
        <div className="mb-3">
          {status === 'ended' ? (
            <div className="text-3xl font-bold text-gray-400">
              已结束
            </div>
          ) : (
            <div className="flex items-baseline gap-2">
              <div className={`text-4xl font-bold tabular-nums ${
                isUrgent ? 'text-red-500' : 'text-blue-500 dark:text-blue-400'
              }`}>
                {daysRemaining}
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                天 <span className="text-xs">剩余 {weeksRemaining} 周 {daysRemaining % 7} 天</span>
              </span>
            </div>
          )}
        </div>

        {/* Date and duration */}
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
          <Calendar className="w-4 h-4" />
          {event.endDate ? (
            <span>
              {formatMonthDay(event.date)} - {formatMonthDay(event.endDate)}
            </span>
          ) : (
            <span>{formatDate(event.date)}</span>
          )}
          {event.duration && (
            <>
              <span>·</span>
              <span className="font-medium">{event.duration}</span>
            </>
          )}
        </div>

        {/* Category */}
        {event.category && (
          <div className="mt-2">
            <span className="inline-block px-2 py-1 text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-md font-medium">
              {event.category}
              {event.subCategory && ` · ${event.subCategory}`}
            </span>
          </div>
        )}

        {/* Province/Location for civil service */}
        {event.provinces && event.provinces.length > 0 && (
          <div className="mt-1">
            <span className="inline-block px-2 py-1 text-xs bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-md">
              {event.provinces.length > 1 ? `${event.provinces.length}省份` : event.provinces[0]}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
