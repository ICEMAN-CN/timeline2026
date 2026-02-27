'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Event, UserEvent } from '@/types';
import { holidays } from '@/data/holidays';
import { exams } from '@/data/exams';
import { useStore } from '@/store/useStore';
import { getAnnualProgress, sortEventsByDate } from '@/utils/dateUtils';
import { EventTimeline } from '@/components/events/EventTimeline';
import { EventFilters } from '@/components/events/EventFilters';
import { SearchInput } from '@/components/common/SearchInput';
import { ProgressBar } from '@/components/common/ProgressBar';
import { EventDetailModal } from '@/components/modals/EventDetailModal';
import { AddEventModal } from '@/components/modals/AddEventModal';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function Home() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [eventToEdit, setEventToEdit] = useState<UserEvent | null>(null);

  const { type, search, showFavoritesOnly, favorites, toggleFavorite, customEvents, isDark, category, subCategory, province, city, deleteCustomEvent, initializeTheme } = useStore();

  // Initialize theme from system preference on first load
  useEffect(() => {
    // Check if there's a saved preference
    const savedTheme = localStorage.getItem('timeline-storage');
    if (!savedTheme) {
      // No saved preference, use system preference
      initializeTheme();
    }
  }, [initializeTheme]);

  // Apply dark mode
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Combine all events
  const allEvents: Event[] = useMemo(() => {
    return [...holidays, ...exams, ...customEvents.map(e => ({
      id: e.id,
      name: e.name,
      type: e.type,
      date: e.date,
      endDate: e.endDate,
      description: e.description,
      category: e.category,
      subCategory: e.subCategory,
      provinces: e.provinces,
      cities: e.cities,
      quarter: Math.ceil((e.date.getMonth() + 1) / 3),
    }))];
  }, [customEvents]);

  // Filter and sort events
  const filteredEvents = useMemo(() => {
    let filtered = allEvents;

    // Filter by type
    if (type !== 'all') {
      if (type === 'civil-service') {
        filtered = filtered.filter(e => e.category === '公务员');
      } else {
        filtered = filtered.filter(e => e.type === type);
      }
    }

    // Filter by sub-category (for civil service)
    if (subCategory) {
      filtered = filtered.filter(e => e.subCategory === subCategory);
    }

    // Filter by province
    if (province) {
      filtered = filtered.filter(e =>
        !e.provinces || e.provinces.length === 0 || e.provinces.includes(province)
      );
    }

    // Filter by city
    if (city) {
      filtered = filtered.filter(e =>
        !e.cities || e.cities.length === 0 || e.cities.includes(city)
      );
    }

    // Filter by search
    if (search) {
      filtered = filtered.filter(e =>
        e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.category?.toLowerCase().includes(search.toLowerCase()) ||
        e.subCategory?.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by favorites
    if (showFavoritesOnly) {
      filtered = filtered.filter(e => favorites.has(e.id));
    }

    return sortEventsByDate(filtered);
  }, [allEvents, type, search, showFavoritesOnly, favorites, subCategory, province, city]);

  const annualProgress = getAnnualProgress();

  // Handle event click
  const handleEventClick = (event: Event) => {
    setSelectedEvent(event);
    setIsDetailModalOpen(true);
  };

  // Handle edit event
  const handleEditEvent = (event: Event) => {
    const customEvent = customEvents.find(e => e.id === event.id);
    if (customEvent) {
      setEventToEdit(customEvent);
      setIsDetailModalOpen(false);
      setIsAddModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Header onAddEvent={() => setIsAddModalOpen(true)} />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Annual Progress */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              2026 年度进度
            </h2>
            <ProgressBar
              progress={annualProgress}
              label="今年已过去"
              size="lg"
            />
          </div>

          {/* Filters and Search */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-8 space-y-4">
            <EventFilters />
            <SearchInput
              value={search}
              onChange={(value) => useStore.getState().setFilter({ search: value })}
              placeholder="搜索事件名称或类别..."
            />
          </div>

          {/* Event Timeline */}
          <EventTimeline
            events={filteredEvents}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onEventClick={handleEventClick}
          />

          {/* Empty state */}
          {filteredEvents.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                没有找到匹配的事件
              </p>
            </div>
          )}
        </div>

        {/* Modals */}
        <EventDetailModal
          event={selectedEvent}
          isOpen={isDetailModalOpen}
          onClose={() => {
            setIsDetailModalOpen(false);
            setSelectedEvent(null);
          }}
          onEdit={handleEditEvent}
          onDelete={deleteCustomEvent}
        />

        <AddEventModal
          isOpen={isAddModalOpen}
          onClose={() => {
            setIsAddModalOpen(false);
            setEventToEdit(null);
          }}
          eventToEdit={eventToEdit}
        />
      </main>
      <Footer />
    </div>
  );
}
