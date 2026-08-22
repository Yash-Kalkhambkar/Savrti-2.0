import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SecondaryPillButton } from './SecondaryPillButton';

// Requirements 2.2, 2.10

describe('SecondaryPillButton', () => {
  // --- Rendering ---

  it('renders with correct text', () => {
    render(<SecondaryPillButton>Edit</SecondaryPillButton>);
    expect(screen.getByRole('button', { name: /edit/i })).toBeInTheDocument();
  });

  it('renders children including non-text nodes', () => {
    render(
      <SecondaryPillButton>
        <span data-testid="icon">★</span>
        Reject
      </SecondaryPillButton>
    );
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /reject/i })).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(<SecondaryPillButton className="my-class">Edit</SecondaryPillButton>);
    expect(screen.getByRole('button', { name: /edit/i })).toHaveClass('my-class');
  });

  it('supports different button types', () => {
    const { rerender } = render(<SecondaryPillButton type="submit">Submit</SecondaryPillButton>);
    expect(screen.getByRole('button', { name: /submit/i })).toHaveAttribute('type', 'submit');

    rerender(<SecondaryPillButton type="reset">Reset</SecondaryPillButton>);
    expect(screen.getByRole('button', { name: /reset/i })).toHaveAttribute('type', 'reset');

    rerender(<SecondaryPillButton type="button">Button</SecondaryPillButton>);
    expect(screen.getByRole('button', { name: /button/i })).toHaveAttribute('type', 'button');
  });

  it('has default type="button" to avoid accidental form submission', () => {
    render(<SecondaryPillButton>Edit</SecondaryPillButton>);
    expect(screen.getByRole('button', { name: /edit/i })).toHaveAttribute('type', 'button');
  });

  // --- Interaction ---

  it('calls onClick when clicked', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<SecondaryPillButton onClick={handleClick}>Edit</SecondaryPillButton>);

    await user.click(screen.getByRole('button', { name: /edit/i }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when disabled', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(
      <SecondaryPillButton onClick={handleClick} disabled>
        Edit
      </SecondaryPillButton>
    );

    await user.click(screen.getByRole('button', { name: /edit/i }));

    expect(handleClick).not.toHaveBeenCalled();
  });

  // --- Disabled state ---

  it('is disabled when disabled=true', () => {
    render(<SecondaryPillButton disabled>Edit</SecondaryPillButton>);
    expect(screen.getByRole('button', { name: /edit/i })).toBeDisabled();
  });

  it('has disabled:opacity-50 class for reduced opacity when disabled', () => {
    render(<SecondaryPillButton disabled>Edit</SecondaryPillButton>);
    expect(screen.getByRole('button', { name: /edit/i })).toHaveClass('disabled:opacity-50');
  });

  // --- Mercury design token compliance (Requirement 2.2) ---

  it('has Ghost Blue translucent background (20% opacity)', () => {
    render(<SecondaryPillButton>Edit</SecondaryPillButton>);
    const button = screen.getByRole('button', { name: /edit/i });
    // The exact Tailwind class used for rgba(205,221,255,0.2)
    expect(button.className).toContain('bg-[rgba(205,221,255,0.2)]');
  });

  it('has Starlight text color', () => {
    render(<SecondaryPillButton>Edit</SecondaryPillButton>);
    expect(screen.getByRole('button', { name: /edit/i })).toHaveClass(
      'text-[var(--color-starlight)]'
    );
  });

  it('has 40px border radius', () => {
    render(<SecondaryPillButton>Edit</SecondaryPillButton>);
    expect(screen.getByRole('button', { name: /edit/i })).toHaveClass('rounded-[40px]');
  });

  it('has correct padding (20px horizontal, 8px vertical)', () => {
    render(<SecondaryPillButton>Edit</SecondaryPillButton>);
    // px-5 = 20px, py-2 = 8px in Tailwind
    expect(screen.getByRole('button', { name: /edit/i })).toHaveClass('px-5', 'py-2');
  });

  it('has correct font size (16px)', () => {
    render(<SecondaryPillButton>Edit</SecondaryPillButton>);
    expect(screen.getByRole('button', { name: /edit/i })).toHaveClass('text-[16px]');
  });

  it('has correct font weight (400 / normal)', () => {
    render(<SecondaryPillButton>Edit</SecondaryPillButton>);
    const button = screen.getByRole('button', { name: /edit/i });
    expect(button).toHaveClass('font-normal');
    expect(button).toHaveStyle({ fontWeight: 400 });
  });

  // --- Hover behavior (Requirement 2.10) ---

  it('has hover state that increases opacity to 30%', () => {
    render(<SecondaryPillButton>Edit</SecondaryPillButton>);
    const button = screen.getByRole('button', { name: /edit/i });
    // The hover class increases opacity of the background
    expect(button.className).toContain('hover:bg-[rgba(205,221,255,0.3)]');
  });

  it('has transition class for smooth hover animation', () => {
    render(<SecondaryPillButton>Edit</SecondaryPillButton>);
    const button = screen.getByRole('button', { name: /edit/i });
    expect(button).toHaveClass('transition-all');
    expect(button).toHaveClass('duration-150');
  });

  // --- Accessibility ---

  it('has role="button"', () => {
    render(<SecondaryPillButton>Edit</SecondaryPillButton>);
    expect(screen.getByRole('button', { name: /edit/i })).toBeInTheDocument();
  });

  it('accessible name is derived from children text content', () => {
    render(<SecondaryPillButton>Reject Request</SecondaryPillButton>);
    expect(screen.getByRole('button', { name: 'Reject Request' })).toBeInTheDocument();
  });

  it('is keyboard accessible and can be activated with Enter', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<SecondaryPillButton onClick={handleClick}>Edit</SecondaryPillButton>);

    const button = screen.getByRole('button', { name: /edit/i });
    button.focus();

    expect(button).toHaveFocus();
    await user.keyboard('{Enter}');

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('is keyboard accessible and can be activated with Space', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<SecondaryPillButton onClick={handleClick}>Edit</SecondaryPillButton>);

    const button = screen.getByRole('button', { name: /edit/i });
    button.focus();

    expect(button).toHaveFocus();
    await user.keyboard(' ');

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('is focusable when not disabled', () => {
    render(<SecondaryPillButton>Edit</SecondaryPillButton>);
    const button = screen.getByRole('button', { name: /edit/i });
    button.focus();
    expect(button).toHaveFocus();
  });

  it('is not focusable when disabled', () => {
    render(<SecondaryPillButton disabled>Edit</SecondaryPillButton>);
    const button = screen.getByRole('button', { name: /edit/i });
    button.focus();
    // Disabled buttons cannot receive focus
    expect(button).not.toHaveFocus();
  });
});
