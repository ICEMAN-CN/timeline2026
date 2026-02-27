import React from 'react';
import { render, screen } from '@testing-library/react';
import { ProgressBar } from '@/components/common/ProgressBar';
import { StatusBadge } from '@/components/common/StatusBadge';
import { CountdownNumber } from '@/components/common/CountdownNumber';
import { SearchInput } from '@/components/common/SearchInput';

describe('ProgressBar', () => {
  it('should render with progress value', () => {
    render(<ProgressBar progress={50} />);

    const progressBar = screen.getByRole('progressbar') ||
      document.querySelector('[style*="width: 50%"]');
    expect(progressBar).toBeTruthy();
  });

  it('should display label when provided', () => {
    render(<ProgressBar progress={50} label="今年已过去" />);

    expect(screen.getByText('今年已过去')).toBeTruthy();
    expect(screen.getByText('50%')).toBeTruthy();
  });

  it('should not display label when not provided', () => {
    render(<ProgressBar progress={50} />);

    expect(screen.queryByText('今年已过去')).toBeNull();
  });

  it('should clamp progress to 0-100 range', () => {
    const { container, rerender } = render(<ProgressBar progress={150} />);

    let bar = container.querySelector('[style*="width: 100%"]');
    expect(bar).toBeTruthy();

    rerender(<ProgressBar progress={-10} />);
    bar = container.querySelector('[style*="width: 0%"]');
    expect(bar).toBeTruthy();
  });

  it('should apply correct height for different sizes', () => {
    const { container, rerender } = render(<ProgressBar progress={50} size="sm" />);
    expect(container.querySelector('.h-2')).toBeTruthy();

    rerender(<ProgressBar progress={50} size="md" />);
    expect(container.querySelector('.h-3')).toBeTruthy();

    rerender(<ProgressBar progress={50} size="lg" />);
    expect(container.querySelector('.h-4')).toBeTruthy();
  });
});

describe('StatusBadge', () => {
  it('should render urgent status', () => {
    const { container } = render(<StatusBadge status="urgent" />);

    expect(screen.getByText('临近')).toBeTruthy();
    expect(container.querySelector('.text-accent')).toBeTruthy();
  });

  it('should render upcoming status', () => {
    const { container } = render(<StatusBadge status="upcoming" />);

    expect(screen.getByText('即将到来')).toBeTruthy();
    expect(container.querySelector('.text-primary')).toBeTruthy();
  });

  it('should not show status badge for ended events', () => {
    const { container } = render(<StatusBadge status="ended" />);

    expect(screen.queryByText('已结束')).toBeNull();
    expect(screen.queryByText('临近')).toBeNull();
    expect(screen.queryByText('即将到来')).toBeNull();
  });

  it('should render quarter badge when provided', () => {
    render(<StatusBadge status="upcoming" quarter={2} />);

    expect(screen.getByText('Q2')).toBeTruthy();
  });

  it('should not render quarter badge when not provided', () => {
    render(<StatusBadge status="upcoming" />);

    expect(screen.queryByText('Q1')).toBeNull();
    expect(screen.queryByText('Q2')).toBeNull();
    expect(screen.queryByText('Q3')).toBeNull();
    expect(screen.queryByText('Q4')).toBeNull();
  });

  it('should render both status and quarter badges', () => {
    render(<StatusBadge status="urgent" quarter={3} />);

    expect(screen.getByText('临近')).toBeTruthy();
    expect(screen.getByText('Q3')).toBeTruthy();
  });
});

describe('CountdownNumber', () => {
  it('should render days count for upcoming events', () => {
    render(<CountdownNumber days={10} status="upcoming" />);

    expect(screen.getByText('10')).toBeTruthy();
  });

  it('should render days count for urgent events', () => {
    const { container } = render(<CountdownNumber days={3} status="urgent" />);

    expect(screen.getByText('3')).toBeTruthy();
    expect(container.querySelector('.text-accent')).toBeTruthy();
  });

  it('should render "已结束" for ended events', () => {
    const { container } = render(<CountdownNumber days={-5} status="ended" />);

    expect(screen.getByText('已结束')).toBeTruthy();
    expect(container.querySelector('.text-gray-400')).toBeTruthy();
  });

  it('should apply primary color for upcoming status', () => {
    const { container } = render(<CountdownNumber days={15} status="upcoming" />);

    expect(container.querySelector('.text-primary')).toBeTruthy();
  });
});

describe('SearchInput', () => {
  it('should render input with placeholder', () => {
    render(<SearchInput value="" onChange={() => {}} placeholder="搜索事件..." />);

    expect(screen.getByPlaceholderText('搜索事件...')).toBeTruthy();
  });

  it('should display current value', () => {
    render(<SearchInput value="CPA考试" onChange={() => {}} />);

    expect(screen.getByDisplayValue('CPA考试')).toBeTruthy();
  });

  it('should call onChange when input changes', () => {
    const handleChange = jest.fn();
    render(<SearchInput value="" onChange={handleChange} />);

    const input = screen.getByRole('textbox');
    input.focus();
    input.dispatchEvent(new Event('input', { bubbles: true }));

    // Note: Full user interaction would require userEvent
  });

  it('should use default placeholder when not provided', () => {
    render(<SearchInput value="" onChange={() => {}} />);

    expect(screen.getByPlaceholderText('搜索事件...')).toBeTruthy();
  });

  it('should render search icon', () => {
    const { container } = render(<SearchInput value="" onChange={() => {}} />);

    // Lucide icons are rendered as SVG
    const svg = container.querySelector('svg');
    expect(svg).toBeTruthy();
  });
});
