'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, ExternalLink, Edit, Trash2 } from 'lucide-react';
import { Event, UserEvent } from '@/types';
import { useCountdown } from '@/hooks/useCountdown';
import { formatDate, formatDateRange, getEventDuration } from '@/utils/dateUtils';
import { MOTIVATIONAL_QUOTES } from '@/utils/constants';

interface EventDetailModalProps {
  event: Event | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit?: (event: Event) => void;
  onDelete?: (eventId: string) => void;
}

export function EventDetailModal({ event, isOpen, onClose, onEdit, onDelete }: EventDetailModalProps) {
  const { daysRemaining, weeksRemaining, status } = useCountdown(event?.date || new Date());
  const quote = event?.quote || MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!event) return null;

  const isCustomEvent = 'isCustom' in event && event.isCustom === true;
  const eventDuration = event.endDate ? getEventDuration(event.date, event.endDate) : 1;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="bg-card dark:bg-card rounded-modal shadow-modal max-w-lg w-full p-8 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Event icon */}
              {event.icon && (
                <div className="text-5xl mb-4">{event.icon}</div>
              )}

              {/* Event name */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                {event.name}
              </h2>

              {/* Countdown */}
              <div className="text-center mb-6">
                <div className={`text-6xl font-bold mb-2 ${
                  status === 'urgent' ? 'text-accent' :
                  status === 'ended' ? 'text-gray-400' : 'text-primary'
                }`}>
                  {status === 'ended' ? '已结束' : `${daysRemaining} 天`}
                </div>
                {status !== 'ended' && (
                  <p className="text-gray-600 dark:text-gray-400">
                    剩余 <span className="font-semibold">{weeksRemaining}</span> 周 <span className="font-semibold">{daysRemaining % 7}</span> 天
                  </p>
                )}
              </div>

              {/* Event details */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <Calendar className="w-5 h-5" />
                  {event.endDate ? (
                    <div className="text-lg">
                      <div>{formatDateRange(event.date, event.endDate)}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-500">共 {eventDuration} 天</div>
                    </div>
                  ) : (
                    <span className="text-lg">{formatDate(event.date)}</span>
                  )}
                  {event.duration && !event.endDate && (
                    <span className="text-lg">· {event.duration}</span>
                  )}
                </div>

                {event.category && (
                  <div>
                    <span className="inline-block px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                      {event.category}
                    </span>
                  </div>
                )}

                {event.subCategory && (
                  <div>
                    <span className="inline-block px-3 py-1 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium">
                      {event.subCategory}
                    </span>
                  </div>
                )}

                {event.description && (
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {event.description}
                  </p>
                )}

                {quote && (
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-4 border-l-4 border-blue-500">
                    <p className="text-sm text-gray-700 dark:text-gray-300 italic">
                      &ldquo;{quote}&rdquo;
                    </p>
                  </div>
                )}

                {/* Custom event details */}
                {isCustomEvent && (event as UserEvent).note && (
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {(event as UserEvent).note}
                    </p>
                  </div>
                )}

                {isCustomEvent && (event as UserEvent).repeat === 'yearly' && (
                  <div>
                    <span className="inline-block px-3 py-1 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-sm font-medium">
                      每年重复
                    </span>
                  </div>
                )}
              </div>

              {/* Official URL button for exams */}
              {event.officialUrl && (
                <a
                  href={event.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors"
                >
                  <span>访问官方网站</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              {/* Edit and Delete buttons for custom events */}
              {isCustomEvent && onEdit && onDelete && (
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => onEdit(event)}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                    <span>编辑</span>
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('确定要删除这个事件吗？')) {
                        onDelete(event.id);
                        onClose();
                      }
                    }}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-red-50 hover:bg-red-100 dark:bg-red-900/30 dark:hover:bg-red-900/50 text-red-700 dark:text-red-300 rounded-lg font-medium transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>删除</span>
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
