import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { EventCard } from '@/components/events/EventCard';
import { Event, UserEvent } from '@/types';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, onClick, className, ...props }: any) => {
      // Filter out Framer Motion-specific props
      const { whileHover, whileTap, animate, initial, transition, variants, ...domProps } = props;
      return (
        <div onClick={onClick} className={className} {...domProps}>
          {children}
        </div>
      );
    },
  },
}));

// Mock useCountdown hook
jest.mock('@/hooks/useCountdown', () => ({
  useCountdown: jest.fn(() => ({
    daysRemaining: 10,
    weeksRemaining: 1,
    status: 'upcoming',
  })),
}));

describe('EventCard', () => {
  const mockEvent: Event = {
    id: 'test-1',
    name: 'Test Event',
    type: 'exam',
    date: new Date('2026-07-01'),
    quarter: 3,
    category: '测试类别',
  };

  const defaultProps = {
    event: mockEvent,
    isFavorite: false,
    onToggleFavorite: jest.fn(),
    onClick: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render event name', () => {
    render(<EventCard {...defaultProps} />);

    expect(screen.getByText('Test Event')).toBeTruthy();
  });

  it('should call onClick when card is clicked', () => {
    const onClick = jest.fn();
    render(<EventCard {...defaultProps} onClick={onClick} />);

    const card = screen.getByText('Test Event').closest('div');
    if (card) {
      fireEvent.click(card);
    }

    expect(onClick).toHaveBeenCalled();
  });

  it('should call onToggleFavorite when favorite button is clicked', () => {
    const onToggleFavorite = jest.fn();
    render(<EventCard {...defaultProps} onToggleFavorite={onToggleFavorite} />);

    // Find favorite button (Heart icon)
    const buttons = screen.getAllByRole('button');
    const favoriteButton = buttons.find(btn => btn.querySelector('svg'));

    if (favoriteButton) {
      fireEvent.click(favoriteButton);
    }

    expect(onToggleFavorite).toHaveBeenCalled();
  });

  it('should display favorite state', () => {
    const { container, rerender } = render(<EventCard {...defaultProps} isFavorite={false} />);

    // Not favorite - should have gray heart
    const heartNotFilled = container.querySelector('.text-gray-400');
    expect(heartNotFilled).toBeTruthy();

    rerender(<EventCard {...defaultProps} isFavorite={true} />);

    // Favorite - should have red heart
    const heartFilled = container.querySelector('.fill-red-500');
    expect(heartFilled).toBeTruthy();
  });

  it('should display category when provided', () => {
    render(<EventCard {...defaultProps} />);

    expect(screen.getByText(/测试类别/)).toBeTruthy();
  });

  it('should display subCategory when provided', () => {
    const eventWithSubCategory: Event = {
      ...mockEvent,
      subCategory: '省考',
    };

    render(<EventCard {...defaultProps} event={eventWithSubCategory} />);

    expect(screen.getByText(/省考/)).toBeTruthy();
  });

  it('should display provinces for civil service exams', () => {
    const eventWithProvinces: Event = {
      ...mockEvent,
      provinces: ['广东', '江苏'],
    };

    render(<EventCard {...defaultProps} event={eventWithProvinces} />);

    expect(screen.getByText('2省份')).toBeTruthy();
  });

  it('should display single province name', () => {
    const eventWithProvince: Event = {
      ...mockEvent,
      provinces: ['广东'],
    };

    render(<EventCard {...defaultProps} event={eventWithProvince} />);

    expect(screen.getByText('广东')).toBeTruthy();
  });

  it('should display event icon when provided', () => {
    const eventWithIcon: Event = {
      ...mockEvent,
      icon: '🎉',
    };

    render(<EventCard {...defaultProps} event={eventWithIcon} />);

    expect(screen.getByText('🎉')).toBeTruthy();
  });

  it('should display custom event badge for custom type', () => {
    const customEvent: UserEvent = {
      ...mockEvent,
      type: 'custom',
      customType: 'birthday',
      isCustom: true,
    };

    render(<EventCard {...defaultProps} event={customEvent} />);

    expect(screen.getByText('自定义')).toBeTruthy();
  });

  it('should display custom type icon for birthday', () => {
    const birthdayEvent: UserEvent = {
      ...mockEvent,
      type: 'custom',
      customType: 'birthday',
      isCustom: true,
    };

    render(<EventCard {...defaultProps} event={birthdayEvent} />);

    expect(screen.getByText('🎂')).toBeTruthy();
  });

  it('should display custom type icon for anniversary', () => {
    const anniversaryEvent: UserEvent = {
      ...mockEvent,
      type: 'custom',
      customType: 'anniversary',
      isCustom: true,
    };

    render(<EventCard {...defaultProps} event={anniversaryEvent} />);

    expect(screen.getByText('💕')).toBeTruthy();
  });

  it('should display custom type icon for goal', () => {
    const goalEvent: UserEvent = {
      ...mockEvent,
      type: 'custom',
      customType: 'goal',
      isCustom: true,
    };

    render(<EventCard {...defaultProps} event={goalEvent} />);

    expect(screen.getByText('🎯')).toBeTruthy();
  });

  it('should display duration when provided', () => {
    const eventWithDuration: Event = {
      ...mockEvent,
      duration: '放假3天',
    };

    render(<EventCard {...defaultProps} event={eventWithDuration} />);

    expect(screen.getByText('放假3天')).toBeTruthy();
  });

  it('should apply urgent styling for urgent events', () => {
    // Mock urgent status
    jest.spyOn(require('@/hooks/useCountdown'), 'useCountdown').mockReturnValue({
      daysRemaining: 3,
      weeksRemaining: 0,
      status: 'urgent',
    });

    const { container } = render(<EventCard {...defaultProps} />);

    expect(container.querySelector('.border-red-500')).toBeTruthy();
    expect(screen.getByText('🔥')).toBeTruthy();
  });

  it('should apply ended styling for ended events', () => {
    // Mock ended status
    jest.spyOn(require('@/hooks/useCountdown'), 'useCountdown').mockReturnValue({
      daysRemaining: -5,
      weeksRemaining: 0,
      status: 'ended',
    });

    const { container } = render(<EventCard {...defaultProps} />);

    expect(container.querySelector('.opacity-60')).toBeTruthy();
    expect(screen.getByText('已结束')).toBeTruthy();
  });
});
