import React from 'react';

interface CountdownNumberProps {
  days: number;
  status: 'urgent' | 'upcoming' | 'ended';
}

export function CountdownNumber({ days, status }: CountdownNumberProps) {
  const getColor = () => {
    if (status === 'ended') return 'text-gray-400';
    if (status === 'urgent') return 'text-accent';
    return 'text-primary';
  };

  const getText = () => {
    if (status === 'ended') return '已结束';
    return `${days}`;
  };

  return (
    <div className={`text-5xl font-bold ${getColor()} transition-colors`}>
      {getText()}
    </div>
  );
}
