/**
 * Unit tests for layout and navigation components
 * Validates: Requirements 2.4, 2.5, 2.6, 2.7, 2.8
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Card } from './Card';
import { Divider } from './Divider';
import { Container } from './Container';
import { NavigationLink } from './NavigationLink';
import { InteractiveFeatureLink } from './InteractiveFeatureLink';
import { FooterLink } from './FooterLink';

// ---------------------------------------------------------------------------
// Card — Requirement 2.4
// ---------------------------------------------------------------------------

describe('Card', () => {
  // --- Rendering ---

  it('renders children', () => {
    render(<Card><p>Card content</p></Card>);
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(<Card className="my-card">Content</Card>);
    expect(container.firstChild).toHaveClass('my-card');
  });

  it('renders as a div by default', () => {
    const { container } = render(<Card>Content</Card>);
    expect(container.firstChild?.nodeName).toBe('DIV');
  });

  // --- Mercury design token compliance (Requirement 2.4) ---

  it('has Graphite background color', () => {
    const { container } = render(<Card>Content</Card>);
    expect(container.firstChild).toHaveClass('bg-[var(--color-graphite)]');
  });

  it('has 0px border radius (rounded-none)', () => {
    const { container } = render(<Card>Content</Card>);
    expect(container.firstChild).toHaveClass('rounded-none');
  });

  it('has 24px padding (p-6)', () => {
    const { container } = render(<Card>Content</Card>);
    expect(container.firstChild).toHaveClass('p-6');
  });

  // --- Hover behavior (Requirement 2.4) ---

  it('applies hover brightness class when hoverable=true', () => {
    const { container } = render(<Card hoverable>Content</Card>);
    expect(container.firstChild).toHaveClass('hover:brightness-110');
  });

  it('applies transition class when hoverable=true', () => {
    const { container } = render(<Card hoverable>Content</Card>);
    expect(container.firstChild).toHaveClass('transition-all');
    expect(container.firstChild).toHaveClass('duration-200');
  });

  it('does not apply hover class when hoverable is not set', () => {
    const { container } = render(<Card>Content</Card>);
    expect(container.firstChild).not.toHaveClass('hover:brightness-110');
  });

  // --- onClick behavior (Requirement 2.4) ---

  it('calls onClick when clicked', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<Card onClick={handleClick}>Clickable Card</Card>);

    await user.click(screen.getByText('Clickable Card'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('has role="button" when onClick is provided', () => {
    const handleClick = vi.fn();
    render(<Card onClick={handleClick}>Clickable Card</Card>);

    expect(screen.getByRole('button', { name: /clickable card/i })).toBeInTheDocument();
  });

  it('is keyboard accessible with Enter when onClick is provided', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<Card onClick={handleClick}>Card</Card>);

    const card = screen.getByRole('button', { name: /card/i });
    card.focus();
    await user.keyboard('{Enter}');

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('is keyboard accessible with Space when onClick is provided', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<Card onClick={handleClick}>Card</Card>);

    const card = screen.getByRole('button', { name: /card/i });
    card.focus();
    await user.keyboard(' ');

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('has tabIndex=0 when onClick is provided', () => {
    const handleClick = vi.fn();
    render(<Card onClick={handleClick}>Card</Card>);

    expect(screen.getByRole('button', { name: /card/i })).toHaveAttribute('tabindex', '0');
  });

  it('does not have role="button" without onClick', () => {
    const { container } = render(<Card>Card</Card>);
    // No button role when no onClick
    expect(container.querySelector('[role="button"]')).not.toBeInTheDocument();
  });

  it('applies hover class when onClick is provided (implies hoverable)', () => {
    const handleClick = vi.fn();
    const { container } = render(<Card onClick={handleClick}>Card</Card>);
    expect(container.firstChild).toHaveClass('hover:brightness-110');
  });

  it('has focus ring class when onClick is provided', () => {
    const handleClick = vi.fn();
    const { container } = render(<Card onClick={handleClick}>Card</Card>);
    expect(container.firstChild).toHaveClass('focus:ring-2');
    expect(container.firstChild).toHaveClass('focus:ring-[var(--color-mercury-blue)]');
  });
});

// ---------------------------------------------------------------------------
// Divider — Requirement 2.6
// ---------------------------------------------------------------------------

describe('Divider', () => {
  // --- Rendering ---

  it('renders a horizontal divider by default', () => {
    render(<Divider />);
    const divider = screen.getByRole('separator');
    expect(divider).toBeInTheDocument();
  });

  it('renders an <hr> for horizontal orientation', () => {
    const { container } = render(<Divider />);
    expect(container.querySelector('hr')).toBeInTheDocument();
  });

  it('renders a <div> for vertical orientation', () => {
    const { container } = render(<Divider orientation="vertical" />);
    expect(container.querySelector('div')).toBeInTheDocument();
  });

  // --- Mercury design token compliance (Requirement 2.6) ---

  it('horizontal divider has Lead border color', () => {
    const { container } = render(<Divider />);
    expect(container.querySelector('hr')).toHaveClass('border-[var(--color-lead)]');
  });

  it('vertical divider has Lead border color', () => {
    const { container } = render(<Divider orientation="vertical" />);
    expect(container.querySelector('div')).toHaveClass('border-[var(--color-lead)]');
  });

  it('horizontal divider has vertical margin (my-6)', () => {
    const { container } = render(<Divider />);
    expect(container.querySelector('hr')).toHaveClass('my-6');
  });

  it('vertical divider has horizontal margin (mx-6)', () => {
    const { container } = render(<Divider orientation="vertical" />);
    expect(container.querySelector('div')).toHaveClass('mx-6');
  });

  // --- Orientation ---

  it('horizontal divider has aria-orientation="horizontal"', () => {
    render(<Divider orientation="horizontal" />);
    expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'horizontal');
  });

  it('vertical divider has aria-orientation="vertical"', () => {
    render(<Divider orientation="vertical" />);
    expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical');
  });

  // --- Custom className ---

  it('applies custom className to horizontal divider', () => {
    const { container } = render(<Divider className="custom-divider" />);
    expect(container.querySelector('hr')).toHaveClass('custom-divider');
  });

  it('applies custom className to vertical divider', () => {
    const { container } = render(<Divider orientation="vertical" className="custom-divider" />);
    expect(container.querySelector('div')).toHaveClass('custom-divider');
  });
});

// ---------------------------------------------------------------------------
// Container — Requirements 10.1, 10.2, 10.3, 10.4
// ---------------------------------------------------------------------------

describe('Container', () => {
  // --- Rendering ---

  it('renders children', () => {
    render(<Container><p>Container content</p></Container>);
    expect(screen.getByText('Container content')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(<Container className="my-container">Content</Container>);
    expect(container.firstChild).toHaveClass('my-container');
  });

  // --- Max-width (Requirement 10.1) ---

  it('has max-width 1200px by default (xl)', () => {
    const { container } = render(<Container>Content</Container>);
    expect(container.firstChild).toHaveClass('max-w-[1200px]');
  });

  it('has max-width sm variant (640px)', () => {
    const { container } = render(<Container maxWidth="sm">Content</Container>);
    expect(container.firstChild).toHaveClass('max-w-[640px]');
  });

  it('has max-width md variant (768px)', () => {
    const { container } = render(<Container maxWidth="md">Content</Container>);
    expect(container.firstChild).toHaveClass('max-w-[768px]');
  });

  it('has max-width lg variant (1024px)', () => {
    const { container } = render(<Container maxWidth="lg">Content</Container>);
    expect(container.firstChild).toHaveClass('max-w-[1024px]');
  });

  it('has max-width xl variant (1200px)', () => {
    const { container } = render(<Container maxWidth="xl">Content</Container>);
    expect(container.firstChild).toHaveClass('max-w-[1200px]');
  });

  it('has max-width full variant', () => {
    const { container } = render(<Container maxWidth="full">Content</Container>);
    expect(container.firstChild).toHaveClass('max-w-full');
  });

  // --- Responsive padding (Requirements 10.2, 10.3, 10.4) ---

  it('has 16px mobile padding (px-4)', () => {
    const { container } = render(<Container>Content</Container>);
    expect(container.firstChild).toHaveClass('px-4');
  });

  it('has 32px tablet padding (sm:px-8)', () => {
    const { container } = render(<Container>Content</Container>);
    expect(container.firstChild).toHaveClass('sm:px-8');
  });

  it('has 40px desktop padding (lg:px-10)', () => {
    const { container } = render(<Container>Content</Container>);
    expect(container.firstChild).toHaveClass('lg:px-10');
  });

  // --- Centering ---

  it('is horizontally centered (mx-auto)', () => {
    const { container } = render(<Container>Content</Container>);
    expect(container.firstChild).toHaveClass('mx-auto');
  });
});

// ---------------------------------------------------------------------------
// NavigationLink — Requirements 2.5, 8.4, 8.5, 8.6
// ---------------------------------------------------------------------------

describe('NavigationLink', () => {
  const renderInRouter = (ui: React.ReactElement, initialEntry = '/') =>
    render(<MemoryRouter initialEntries={[initialEntry]}>{ui}</MemoryRouter>);

  // --- Rendering ---

  it('renders with correct text', () => {
    renderInRouter(<NavigationLink to="/browse">Browse</NavigationLink>);
    expect(screen.getByRole('link', { name: /browse/i })).toBeInTheDocument();
  });

  it('renders an <a> tag', () => {
    renderInRouter(<NavigationLink to="/browse">Browse</NavigationLink>);
    expect(screen.getByRole('link', { name: /browse/i }).tagName).toBe('A');
  });

  it('has correct href', () => {
    renderInRouter(<NavigationLink to="/browse">Browse</NavigationLink>);
    expect(screen.getByRole('link', { name: /browse/i })).toHaveAttribute('href', '/browse');
  });

  it('applies custom className', () => {
    renderInRouter(<NavigationLink to="/browse" className="my-link">Browse</NavigationLink>);
    expect(screen.getByRole('link', { name: /browse/i })).toHaveClass('my-link');
  });

  // --- Mercury design token compliance (Requirement 2.5) ---

  it('has transparent background', () => {
    renderInRouter(<NavigationLink to="/browse">Browse</NavigationLink>);
    expect(screen.getByRole('link', { name: /browse/i })).toHaveClass('bg-transparent');
  });

  it('has Starlight text color', () => {
    renderInRouter(<NavigationLink to="/browse">Browse</NavigationLink>);
    expect(screen.getByRole('link', { name: /browse/i })).toHaveClass('text-[var(--color-starlight)]');
  });

  it('has correct font size (16px)', () => {
    renderInRouter(<NavigationLink to="/browse">Browse</NavigationLink>);
    expect(screen.getByRole('link', { name: /browse/i })).toHaveClass('text-[16px]');
  });

  it('has correct font weight (400 / normal)', () => {
    renderInRouter(<NavigationLink to="/browse">Browse</NavigationLink>);
    expect(screen.getByRole('link', { name: /browse/i })).toHaveClass('font-normal');
  });

  it('has horizontal padding', () => {
    renderInRouter(<NavigationLink to="/browse">Browse</NavigationLink>);
    expect(screen.getByRole('link', { name: /browse/i })).toHaveClass('px-4');
  });

  it('has hover brightness class', () => {
    renderInRouter(<NavigationLink to="/browse">Browse</NavigationLink>);
    expect(screen.getByRole('link', { name: /browse/i })).toHaveClass('hover:brightness-125');
  });

  it('has transition class for hover animation', () => {
    renderInRouter(<NavigationLink to="/browse">Browse</NavigationLink>);
    expect(screen.getByRole('link', { name: /browse/i })).toHaveClass('transition-all');
    expect(screen.getByRole('link', { name: /browse/i })).toHaveClass('duration-150');
  });

  // --- Active state (Requirements 8.5, 2.5) ---

  it('has Mercury Blue bottom border when active=true', () => {
    renderInRouter(<NavigationLink to="/browse" active>Browse</NavigationLink>);
    expect(screen.getByRole('link', { name: /browse/i })).toHaveClass(
      'border-[var(--color-mercury-blue)]'
    );
  });

  it('has transparent bottom border when active=false', () => {
    renderInRouter(<NavigationLink to="/browse" active={false}>Browse</NavigationLink>);
    expect(screen.getByRole('link', { name: /browse/i })).toHaveClass('border-transparent');
  });

  it('has 2px bottom border class', () => {
    renderInRouter(<NavigationLink to="/browse" active>Browse</NavigationLink>);
    expect(screen.getByRole('link', { name: /browse/i })).toHaveClass('border-b-2');
  });

  it('does not have Mercury Blue border when inactive', () => {
    renderInRouter(<NavigationLink to="/browse">Browse</NavigationLink>);
    expect(screen.getByRole('link', { name: /browse/i })).not.toHaveClass(
      'border-[var(--color-mercury-blue)]'
    );
  });

  // --- Accessibility ---

  it('has aria-current="page" when active=true', () => {
    renderInRouter(<NavigationLink to="/browse" active>Browse</NavigationLink>);
    expect(screen.getByRole('link', { name: /browse/i })).toHaveAttribute('aria-current', 'page');
  });

  it('does not have aria-current when active=false', () => {
    renderInRouter(<NavigationLink to="/browse">Browse</NavigationLink>);
    expect(screen.getByRole('link', { name: /browse/i })).not.toHaveAttribute('aria-current');
  });

  it('is keyboard accessible via Tab', async () => {
    const user = userEvent.setup();
    renderInRouter(<NavigationLink to="/browse">Browse</NavigationLink>);

    await user.tab();
    expect(screen.getByRole('link', { name: /browse/i })).toHaveFocus();
  });

  it('renders children as accessible name', () => {
    renderInRouter(<NavigationLink to="/add-plant">Add Plant</NavigationLink>);
    expect(screen.getByRole('link', { name: 'Add Plant' })).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// InteractiveFeatureLink — Requirement 2.7
// ---------------------------------------------------------------------------

describe('InteractiveFeatureLink', () => {
  // --- Rendering ---

  it('renders children', () => {
    render(<InteractiveFeatureLink>Feature Link</InteractiveFeatureLink>);
    expect(screen.getByText('Feature Link')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(
      <InteractiveFeatureLink className="my-feature">Feature</InteractiveFeatureLink>
    );
    expect(container.firstChild).toHaveClass('my-feature');
  });

  // --- Mercury design token compliance (Requirement 2.7) ---

  it('has transparent background', () => {
    const { container } = render(
      <InteractiveFeatureLink>Feature</InteractiveFeatureLink>
    );
    expect(container.firstChild).toHaveClass('bg-transparent');
  });

  it('has Starlight text color', () => {
    const { container } = render(
      <InteractiveFeatureLink>Feature</InteractiveFeatureLink>
    );
    expect(container.firstChild).toHaveClass('text-[var(--color-starlight)]');
  });

  it('has 21px font size', () => {
    const { container } = render(
      <InteractiveFeatureLink>Feature</InteractiveFeatureLink>
    );
    expect(container.firstChild).toHaveClass('text-[21px]');
  });

  it('has font-medium (weight 500)', () => {
    const { container } = render(
      <InteractiveFeatureLink>Feature</InteractiveFeatureLink>
    );
    expect(container.firstChild).toHaveClass('font-medium');
    expect(container.firstChild).toHaveStyle({ fontWeight: 500 });
  });

  it('has 1px Lead bottom border', () => {
    const { container } = render(
      <InteractiveFeatureLink>Feature</InteractiveFeatureLink>
    );
    expect(container.firstChild).toHaveClass('border-b');
    expect(container.firstChild).toHaveClass('border-[var(--color-lead)]');
  });

  it('has 24px bottom padding (pb-6)', () => {
    const { container } = render(
      <InteractiveFeatureLink>Feature</InteractiveFeatureLink>
    );
    expect(container.firstChild).toHaveClass('pb-6');
  });

  // --- onClick behavior ---

  it('calls onClick when clicked', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<InteractiveFeatureLink onClick={handleClick}>Feature</InteractiveFeatureLink>);
    await user.click(screen.getByText('Feature'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('has role="button" when onClick is provided', () => {
    render(<InteractiveFeatureLink onClick={vi.fn()}>Feature</InteractiveFeatureLink>);
    expect(screen.getByRole('button', { name: /feature/i })).toBeInTheDocument();
  });

  it('is keyboard accessible with Enter when onClick is provided', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<InteractiveFeatureLink onClick={handleClick}>Feature</InteractiveFeatureLink>);

    const el = screen.getByRole('button', { name: /feature/i });
    el.focus();
    await user.keyboard('{Enter}');

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('is keyboard accessible with Space when onClick is provided', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<InteractiveFeatureLink onClick={handleClick}>Feature</InteractiveFeatureLink>);

    const el = screen.getByRole('button', { name: /feature/i });
    el.focus();
    await user.keyboard(' ');

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('has tabIndex=0 when onClick is provided', () => {
    render(<InteractiveFeatureLink onClick={vi.fn()}>Feature</InteractiveFeatureLink>);
    expect(screen.getByRole('button', { name: /feature/i })).toHaveAttribute('tabindex', '0');
  });

  it('does not have role="button" without onClick', () => {
    const { container } = render(<InteractiveFeatureLink>Feature</InteractiveFeatureLink>);
    expect(container.querySelector('[role="button"]')).not.toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// FooterLink — Requirement 2.8
// ---------------------------------------------------------------------------

describe('FooterLink', () => {
  const renderInRouter = (ui: React.ReactElement) =>
    render(<MemoryRouter>{ui}</MemoryRouter>);

  // --- Rendering ---

  it('renders with correct text', () => {
    renderInRouter(<FooterLink to="/privacy">Privacy Policy</FooterLink>);
    expect(screen.getByRole('link', { name: /privacy policy/i })).toBeInTheDocument();
  });

  it('renders an <a> tag', () => {
    renderInRouter(<FooterLink to="/privacy">Privacy</FooterLink>);
    expect(screen.getByRole('link', { name: /privacy/i }).tagName).toBe('A');
  });

  it('has correct href', () => {
    renderInRouter(<FooterLink to="/terms">Terms</FooterLink>);
    expect(screen.getByRole('link', { name: /terms/i })).toHaveAttribute('href', '/terms');
  });

  it('applies custom className', () => {
    renderInRouter(<FooterLink to="/privacy" className="my-footer-link">Privacy</FooterLink>);
    expect(screen.getByRole('link', { name: /privacy/i })).toHaveClass('my-footer-link');
  });

  // --- Mercury design token compliance (Requirement 2.8) ---

  it('has transparent background', () => {
    renderInRouter(<FooterLink to="/privacy">Privacy</FooterLink>);
    expect(screen.getByRole('link', { name: /privacy/i })).toHaveClass('bg-transparent');
  });

  it('has Silver text color', () => {
    renderInRouter(<FooterLink to="/privacy">Privacy</FooterLink>);
    expect(screen.getByRole('link', { name: /privacy/i })).toHaveClass('text-[var(--color-silver)]');
  });

  it('has 14px font size', () => {
    renderInRouter(<FooterLink to="/privacy">Privacy</FooterLink>);
    expect(screen.getByRole('link', { name: /privacy/i })).toHaveClass('text-[14px]');
  });

  it('has font-normal (weight 400)', () => {
    renderInRouter(<FooterLink to="/privacy">Privacy</FooterLink>);
    expect(screen.getByRole('link', { name: /privacy/i })).toHaveClass('font-normal');
  });

  it('has correct inline font weight style', () => {
    renderInRouter(<FooterLink to="/privacy">Privacy</FooterLink>);
    expect(screen.getByRole('link', { name: /privacy/i })).toHaveStyle({ fontWeight: 400 });
  });

  // --- Hover behavior (Requirement 2.8) ---

  it('has hover brightness class', () => {
    renderInRouter(<FooterLink to="/privacy">Privacy</FooterLink>);
    expect(screen.getByRole('link', { name: /privacy/i })).toHaveClass('hover:brightness-125');
  });

  it('has transition class for smooth hover animation', () => {
    renderInRouter(<FooterLink to="/privacy">Privacy</FooterLink>);
    const link = screen.getByRole('link', { name: /privacy/i });
    expect(link).toHaveClass('transition-all');
    expect(link).toHaveClass('duration-150');
  });

  // --- Accessibility ---

  it('is keyboard accessible via Tab', async () => {
    const user = userEvent.setup();
    renderInRouter(<FooterLink to="/privacy">Privacy</FooterLink>);

    await user.tab();
    expect(screen.getByRole('link', { name: /privacy/i })).toHaveFocus();
  });

  it('renders children as accessible name', () => {
    renderInRouter(<FooterLink to="/terms">Terms of Service</FooterLink>);
    expect(screen.getByRole('link', { name: 'Terms of Service' })).toBeInTheDocument();
  });
});
