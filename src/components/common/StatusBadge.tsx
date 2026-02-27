import React from 'react';

interface StatusBadgeProps {
  status: 'urgent' | 'upcoming' | 'ended';
  quarter?: number;
}

export function StatusBadge({ status, quarter }: StatusBadgeProps) {
  const getStatusStyle = () => {
    switch (status) {
      case 'urgent':
        return 'bg-accent/10 text-accent border-accent/20';
      case 'ended':
        return 'bg-gray-100 text-gray-500 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700';
      default:
        return 'bg-primary/10 text-primary border-primary/20';
    }
  };

  const getQuarterStyle = () => {
    return 'bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-700';
  };

  return (
    <div className="flex gap-2">
      {status !== 'ended' && (
        <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusStyle()}`}>
          {status === 'urgent' ? '临近' : '即将到来'}
        </span>
      )}
      {quarter !== undefined && (
        <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getQuarterStyle()}`}>
          Q{quarter}
        </span>
      )}
    </div>
  );
}
