import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Badge, BadgeStatus } from './Badge';

/**
 * Unit tests for Badge component.
 * Validates: Requirements 6.11, 7.9 (color-coded status badges)
 */
describe('Badge', () => {
  // ── Rendering ────────────────────────────────────────────────────────────

  it('renders children text', () => {
    render(<Badge status="available">Available</Badge>);
    expect(screen.getByText('Available')).toBeInTheDocument();
  });

  it('is rendered as an inline span element', () => {
    render(<Badge status="pending">Pending</Badge>);
    expect(screen.getByText('Pending').tagName).toBe('SPAN');
  });

  it('exposes data-status attribute for each status', () => {
    const statuses: BadgeStatus[] = ['available', 'pending', 'traded', 'approved', 'rejected'];
    statuses.forEach((status) => {
      const { unmount } = render(<Badge status={status}>{status}</Badge>);
      const badge = screen.getByText(status);
      expect(badge).toHaveAttribute('data-status', status);
      unmount();
    });
  });

  // ── Status color mapping ─────────────────────────────────────────────────

  it('AVAILABLE: uses Ghost Blue background (15% opacity) and Ghost Blue text', () => {
    render(<Badge status="available">Available</Badge>);
    const badge = screen.getByText('Available');
    expect(badge).toHaveClass('bg-[rgba(205,221,255,0.15)]');
    expect(badge).toHaveClass('text-[var(--color-ghost-blue)]');
  });

  it('PENDING: uses Starlight background (10% opacity) and Silver text', () => {
    render(<Badge status="pending">Pending</Badge>);
    const badge = screen.getByText('Pending');
    expect(badge).toHaveClass('bg-[rgba(237,237,243,0.10)]');
    expect(badge).toHaveClass('text-[var(--color-silver)]');
  });

  it('TRADED: uses Lead background (20% opacity) and Lead text', () => {
    render(<Badge status="traded">Traded</Badge>);
    const badge = screen.getByText('Traded');
    expect(badge).toHaveClass('bg-[rgba(112,112,125,0.20)]');
    expect(badge).toHaveClass('text-[var(--color-lead)]');
  });

  it('APPROVED: uses Mercury Blue background (15% opacity) and Ghost Blue text', () => {
    render(<Badge status="approved">Approved</Badge>);
    const badge = screen.getByText('Approved');
    expect(badge).toHaveClass('bg-[rgba(82,102,235,0.15)]');
    expect(badge).toHaveClass('text-[var(--color-ghost-blue)]');
  });

  it('REJECTED: uses Lead background (20% opacity) and Lead text', () => {
    render(<Badge status="rejected">Rejected</Badge>);
    const badge = screen.getByText('Rejected');
    expect(badge).toHaveClass('bg-[rgba(112,112,125,0.20)]');
    expect(badge).toHaveClass('text-[var(--color-lead)]');
  });

  // TRADED and REJECTED share the same visual treatment (muted / inactive)
  it('TRADED and REJECTED have identical background and text color classes', () => {
    const { unmount } = render(<Badge status="traded">Traded</Badge>);
    const traded = screen.getByText('Traded');
    const tradedClasses = traded.className;
    unmount();

    render(<Badge status="rejected">Rejected</Badge>);
    const rejected = screen.getByText('Rejected');
    expect(rejected.className).toBe(tradedClasses);
  });

  // ── Styling ──────────────────────────────────────────────────────────────

  it('has 16px border radius', () => {
    render(<Badge status="available">Available</Badge>);
    expect(screen.getByText('Available')).toHaveClass('rounded-[16px]');
  });

  it('has correct padding (px-3 py-1 = 12px/4px)', () => {
    render(<Badge status="available">Available</Badge>);
    expect(screen.getByText('Available')).toHaveClass('px-3', 'py-1');
  });

  it('has 12px font size', () => {
    render(<Badge status="available">Available</Badge>);
    expect(screen.getByText('Available')).toHaveClass('text-[12px]');
  });

  it('has medium font weight', () => {
    render(<Badge status="available">Available</Badge>);
    expect(screen.getByText('Available')).toHaveClass('font-medium');
  });

  // ── Custom className ─────────────────────────────────────────────────────

  it('applies custom className', () => {
    render(<Badge status="approved" className="custom-class">Approved</Badge>);
    expect(screen.getByText('Approved')).toHaveClass('custom-class');
  });

  it('retains base styling classes when custom className is applied', () => {
    render(<Badge status="pending" className="ml-2">Pending</Badge>);
    const badge = screen.getByText('Pending');
    expect(badge).toHaveClass('rounded-[16px]', 'ml-2');
  });

  // ── Children ─────────────────────────────────────────────────────────────

  it('renders non-string children', () => {
    render(
      <Badge status="available">
        <strong data-testid="bold-text">AVAILABLE</strong>
      </Badge>,
    );
    expect(screen.getByTestId('bold-text')).toBeInTheDocument();
  });
});
