import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PrimaryPillButton } from './PrimaryPillButton';

describe('PrimaryPillButton', () => {
  it('renders with correct text', () => {
    render(<PrimaryPillButton>Click Me</PrimaryPillButton>);
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    
    render(<PrimaryPillButton onClick={handleClick}>Click Me</PrimaryPillButton>);
    
    await user.click(screen.getByRole('button', { name: /click me/i }));
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('shows loading spinner when loading=true', () => {
    render(<PrimaryPillButton loading>Submit</PrimaryPillButton>);
    
    const button = screen.getByRole('button', { name: /submit/i });
    const spinner = button.querySelector('svg');
    
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveClass('animate-spin');
  });

  it('is disabled when disabled=true', () => {
    render(<PrimaryPillButton disabled>Click Me</PrimaryPillButton>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    
    expect(button).toBeDisabled();
  });

  it('is disabled when loading=true', () => {
    render(<PrimaryPillButton loading>Submit</PrimaryPillButton>);
    
    const button = screen.getByRole('button', { name: /submit/i });
    
    expect(button).toBeDisabled();
  });

  it('does not call onClick when disabled', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    
    render(<PrimaryPillButton onClick={handleClick} disabled>Click Me</PrimaryPillButton>);
    
    await user.click(screen.getByRole('button', { name: /click me/i }));
    
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('applies custom className', () => {
    render(<PrimaryPillButton className="custom-class">Click Me</PrimaryPillButton>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    
    expect(button).toHaveClass('custom-class');
  });

  it('supports different button types', () => {
    const { rerender } = render(<PrimaryPillButton type="submit">Submit</PrimaryPillButton>);
    expect(screen.getByRole('button', { name: /submit/i })).toHaveAttribute('type', 'submit');
    
    rerender(<PrimaryPillButton type="reset">Reset</PrimaryPillButton>);
    expect(screen.getByRole('button', { name: /reset/i })).toHaveAttribute('type', 'reset');
    
    rerender(<PrimaryPillButton type="button">Button</PrimaryPillButton>);
    expect(screen.getByRole('button', { name: /button/i })).toHaveAttribute('type', 'button');
  });

  it('has correct Mercury Blue background color', () => {
    render(<PrimaryPillButton>Click Me</PrimaryPillButton>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    
    expect(button).toHaveClass('bg-[var(--color-mercury-blue)]');
  });

  it('has correct Pure White text color', () => {
    render(<PrimaryPillButton>Click Me</PrimaryPillButton>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    
    expect(button).toHaveClass('text-[var(--color-pure-white)]');
  });

  it('has 32px border radius', () => {
    render(<PrimaryPillButton>Click Me</PrimaryPillButton>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    
    expect(button).toHaveClass('rounded-[32px]');
  });

  it('has hover state with brightness effect', () => {
    render(<PrimaryPillButton>Click Me</PrimaryPillButton>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    
    expect(button).toHaveClass('hover:brightness-110');
  });

  it('has disabled state with 50% opacity', () => {
    render(<PrimaryPillButton disabled>Click Me</PrimaryPillButton>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    
    expect(button).toHaveClass('disabled:opacity-50');
  });

  it('has correct font weight (500)', () => {
    render(<PrimaryPillButton>Click Me</PrimaryPillButton>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    
    expect(button).toHaveStyle({ fontWeight: 500 });
  });

  it('has correct padding (24px horizontal, 16px vertical)', () => {
    render(<PrimaryPillButton>Click Me</PrimaryPillButton>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    
    // px-6 = 24px, py-4 = 16px in Tailwind
    expect(button).toHaveClass('px-6', 'py-4');
  });

  it('has 150ms transition duration', () => {
    render(<PrimaryPillButton>Click Me</PrimaryPillButton>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    
    expect(button).toHaveClass('duration-150');
  });
});
