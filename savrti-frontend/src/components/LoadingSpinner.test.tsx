import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LoadingSpinner } from './LoadingSpinner';

/**
 * Unit tests for LoadingSpinner component.
 * Validates: Requirements 11.1 (loading spinner with Mercury Blue color)
 */
describe('LoadingSpinner', () => {
  // ── Rendering ────────────────────────────────────────────────────────────

  it('renders an SVG element', () => {
    render(<LoadingSpinner />);
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();
    expect(spinner.tagName).toBe('svg');
  });

  it('has accessible label "Loading"', () => {
    render(<LoadingSpinner />);
    expect(screen.getByLabelText('Loading')).toBeInTheDocument();
  });

  // ── Animation ────────────────────────────────────────────────────────────

  it('has continuous rotation animation class', () => {
    render(<LoadingSpinner />);
    const spinner = screen.getByRole('status');
    expect(spinner).toHaveClass('animate-spin');
  });

  // ── Color ────────────────────────────────────────────────────────────────

  it('uses Mercury Blue color token', () => {
    render(<LoadingSpinner />);
    const spinner = screen.getByRole('status');
    expect(spinner).toHaveClass('text-[var(--color-mercury-blue)]');
  });

  // ── Size variants ────────────────────────────────────────────────────────

  it('defaults to medium (24px) size', () => {
    render(<LoadingSpinner />);
    const spinner = screen.getByRole('status');
    expect(spinner).toHaveClass('h-6', 'w-6');
  });

  it('renders small size (16px)', () => {
    render(<LoadingSpinner size="sm" />);
    const spinner = screen.getByRole('status');
    expect(spinner).toHaveClass('h-4', 'w-4');
  });

  it('renders medium size (24px)', () => {
    render(<LoadingSpinner size="md" />);
    const spinner = screen.getByRole('status');
    expect(spinner).toHaveClass('h-6', 'w-6');
  });

  it('renders large size (32px)', () => {
    render(<LoadingSpinner size="lg" />);
    const spinner = screen.getByRole('status');
    expect(spinner).toHaveClass('h-8', 'w-8');
  });

  // ── Custom className ─────────────────────────────────────────────────────

  it('applies custom className', () => {
    render(<LoadingSpinner className="my-custom-class" />);
    const spinner = screen.getByRole('status');
    expect(spinner).toHaveClass('my-custom-class');
  });

  it('retains base classes when custom className is provided', () => {
    render(<LoadingSpinner size="sm" className="mx-auto" />);
    const spinner = screen.getByRole('status');
    expect(spinner).toHaveClass('animate-spin', 'h-4', 'w-4', 'mx-auto');
  });

  // ── SVG structure ────────────────────────────────────────────────────────

  it('has correct viewBox for 24x24 coordinate system', () => {
    render(<LoadingSpinner />);
    const spinner = screen.getByRole('status');
    expect(spinner).toHaveAttribute('viewBox', '0 0 24 24');
  });

  it('contains a circle element for the track', () => {
    render(<LoadingSpinner />);
    const spinner = screen.getByRole('status');
    const circle = spinner.querySelector('circle');
    expect(circle).toBeInTheDocument();
    expect(circle).toHaveClass('opacity-25');
  });

  it('contains a path element for the spinner arc', () => {
    render(<LoadingSpinner />);
    const spinner = screen.getByRole('status');
    const path = spinner.querySelector('path');
    expect(path).toBeInTheDocument();
    expect(path).toHaveClass('opacity-75');
  });
});
