import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Toast } from './Toast';

/**
 * Unit tests for Toast component.
 * Validates: Requirements 11.7, 11.8, 11.9
 *   11.7 – success messages use Starlight text on Graphite background
 *   11.8 – auto-dismiss after 3000ms
 *   11.9 – error messages persist until user dismisses
 */
describe('Toast', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  // ── Rendering ─────────────────────────────────────────────────────────────

  it('renders the message text', () => {
    render(<Toast message="Plant added successfully!" />);
    expect(screen.getByText('Plant added successfully!')).toBeInTheDocument();
  });

  it('has role="alert" for screen readers', () => {
    render(<Toast message="Hello" />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('has aria-live="polite" for screen reader announcements', () => {
    render(<Toast message="Hello" />);
    const toast = screen.getByRole('alert');
    expect(toast).toHaveAttribute('aria-live', 'polite');
  });

  it('exposes data-type attribute for each toast type', () => {
    const types = ['success', 'error', 'info'] as const;
    types.forEach((type) => {
      const { unmount } = render(<Toast message="msg" type={type} />);
      expect(screen.getByRole('alert')).toHaveAttribute('data-type', type);
      unmount();
    });
  });

  // ── Styling ───────────────────────────────────────────────────────────────

  it('has Graphite background', () => {
    render(<Toast message="Hello" />);
    expect(screen.getByRole('alert')).toHaveClass('bg-[var(--color-graphite)]');
  });

  it('success type uses Starlight text color', () => {
    render(<Toast message="Success!" type="success" />);
    expect(screen.getByRole('alert')).toHaveClass('text-[var(--color-starlight)]');
  });

  it('info type uses Starlight text color', () => {
    render(<Toast message="Info." type="info" />);
    expect(screen.getByRole('alert')).toHaveClass('text-[var(--color-starlight)]');
  });

  it('error type uses Silver text color', () => {
    render(<Toast message="Something went wrong." type="error" />);
    expect(screen.getByRole('alert')).toHaveClass('text-[var(--color-silver)]');
  });

  it('defaults to success type when no type is provided', () => {
    render(<Toast message="Default" />);
    expect(screen.getByRole('alert')).toHaveAttribute('data-type', 'success');
    expect(screen.getByRole('alert')).toHaveClass('text-[var(--color-starlight)]');
  });

  it('has 8px border radius', () => {
    render(<Toast message="Hello" />);
    expect(screen.getByRole('alert')).toHaveClass('rounded-[8px]');
  });

  it('has correct padding (p-4 = 16px)', () => {
    render(<Toast message="Hello" />);
    expect(screen.getByRole('alert')).toHaveClass('p-4');
  });

  // ── Auto-dismiss (Requirement 11.8) ───────────────────────────────────────

  it('calls onClose after 3000ms by default', () => {
    const onClose = vi.fn();
    render(<Toast message="Auto dismiss" onClose={onClose} />);

    expect(onClose).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose after custom duration', () => {
    const onClose = vi.fn();
    render(<Toast message="Fast" duration={1500} onClose={onClose} />);

    act(() => {
      vi.advanceTimersByTime(1499);
    });
    expect(onClose).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does NOT auto-dismiss when duration is 0', () => {
    const onClose = vi.fn();
    render(<Toast message="Persistent" duration={0} onClose={onClose} />);

    act(() => {
      vi.advanceTimersByTime(10_000);
    });

    expect(onClose).not.toHaveBeenCalled();
  });

  it('does NOT auto-dismiss when no onClose is provided', () => {
    // Should not throw and should remain visible
    render(<Toast message="No handler" />);

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(screen.getByText('No handler')).toBeInTheDocument();
  });

  it('does not call onClose before the duration elapses', () => {
    const onClose = vi.fn();
    render(<Toast message="Wait" duration={3000} onClose={onClose} />);

    act(() => {
      vi.advanceTimersByTime(2999);
    });

    expect(onClose).not.toHaveBeenCalled();
  });

  // ── Error persistence (Requirement 11.9) ──────────────────────────────────

  it('error toast with duration=0 persists indefinitely until manually closed', () => {
    const onClose = vi.fn();
    render(<Toast message="API error" type="error" duration={0} onClose={onClose} />);

    act(() => {
      vi.advanceTimersByTime(60_000);
    });

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
  });

  // ── Close button ──────────────────────────────────────────────────────────

  it('renders a close button when onClose is provided', () => {
    const onClose = vi.fn();
    render(<Toast message="Close me" onClose={onClose} />);
    expect(screen.getByRole('button', { name: /close notification/i })).toBeInTheDocument();
  });

  it('does not render a close button when onClose is not provided', () => {
    render(<Toast message="No close" />);
    expect(screen.queryByRole('button', { name: /close notification/i })).not.toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', async () => {
    vi.useRealTimers(); // userEvent needs real timers
    const onClose = vi.fn();
    const user = userEvent.setup();

    render(<Toast message="Close me" onClose={onClose} />);
    await user.click(screen.getByRole('button', { name: /close notification/i }));

    expect(onClose).toHaveBeenCalledTimes(1);
    vi.useFakeTimers();
  });

  it('close button has accessible label', () => {
    const onClose = vi.fn();
    render(<Toast message="Test" onClose={onClose} />);
    const btn = screen.getByRole('button', { name: /close notification/i });
    expect(btn).toHaveAttribute('aria-label', 'Close notification');
  });

  it('close button SVG icon is hidden from screen readers', () => {
    const onClose = vi.fn();
    render(<Toast message="Test" onClose={onClose} />);
    const btn = screen.getByRole('button', { name: /close notification/i });
    const svg = btn.querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
  });

  // ── Timer cleanup ─────────────────────────────────────────────────────────

  it('clears the timer on unmount to prevent memory leaks', () => {
    const onClose = vi.fn();
    const { unmount } = render(
      <Toast message="Unmounted" duration={3000} onClose={onClose} />,
    );

    unmount();

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    // Timer was cleared on unmount so onClose should never fire
    expect(onClose).not.toHaveBeenCalled();
  });
});
