'use client';

import React from 'react';
import { Moon, Sun, Plus } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { ANNUAL_PROGRESS_QUOTES } from '@/utils/constants';

interface HeaderProps {
  onAddEvent: () => void;
}

export function Header({ onAddEvent }: HeaderProps) {
  const { isDark, toggleTheme } = useStore();
  const quote = ANNUAL_PROGRESS_QUOTES[Math.floor(Math.random() * ANNUAL_PROGRESS_QUOTES.length)];

  return (
    <header className="bg-gradient-to-r from-primary to-primary-light text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          {/* Title */}
          <div>
            <h1 className="text-3xl font-bold">TimeLine 2026</h1>
            <p className="text-sm text-white/80 mt-1">{quote}</p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-white/20 transition-colors"
              aria-label="切换主题"
            >
              {isDark ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
            </button>

            {/* Add event button */}
            <button
              onClick={onAddEvent}
              className="flex items-center gap-2 px-4 py-2 bg-white text-primary rounded-lg hover:bg-white/90 transition-colors font-medium"
            >
              <Plus className="w-5 h-5" />
              添加事件
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
