import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TextArea } from './TextArea';

describe('TextArea', () => {
  it('renders with correct text', () => {
    const onChange = vi.fn();
    render(<TextArea value="test value" onChange={onChange} />);
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toBeInTheDocument();
    expect(textarea).toHaveValue('test value');
  });

  it('calls onChange when value changes', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TextArea value="" onChange={onChange} />);
    
    const textarea = screen.getByRole('textbox');
    await user.type(textarea, 'a');
    
    expect(onChange).toHaveBeenCalled();
    expect(onChange).toHaveBeenCalledWith('a');
  });

  it('displays placeholder text', () => {
    const onChange = vi.fn();
    render(
      <TextArea
        value=""
        onChange={onChange}
        placeholder="Enter your description"
      />
    );
    
    const textarea = screen.getByPlaceholderText('Enter your description');
    expect(textarea).toBeInTheDocument();
  });

  it('renders with label', () => {
    const onChange = vi.fn();
    render(
      <TextArea
        value=""
        onChange={onChange}
        label="Description"
        id="description-textarea"
      />
    );
    
    const label = screen.getByText('Description');
    expect(label).toBeInTheDocument();
    expect(label).toHaveAttribute('for', 'description-textarea');
  });

  it('associates label with textarea', () => {
    const onChange = vi.fn();
    render(
      <TextArea
        value=""
        onChange={onChange}
        label="Bio"
        id="bio-textarea"
      />
    );
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveAttribute('id', 'bio-textarea');
  });

  it('shows error message when error prop is provided', () => {
    const onChange = vi.fn();
    render(
      <TextArea
        value=""
        onChange={onChange}
        error="This field is required"
      />
    );
    
    const errorMessage = screen.getByRole('alert');
    expect(errorMessage).toBeInTheDocument();
    expect(errorMessage).toHaveTextContent('This field is required');
  });

  it('is disabled when disabled prop is true', () => {
    const onChange = vi.fn();
    render(<TextArea value="" onChange={onChange} disabled={true} />);
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toBeDisabled();
  });

  it('applies custom className', () => {
    const onChange = vi.fn();
    render(
      <TextArea
        value=""
        onChange={onChange}
        className="custom-class"
      />
    );
    
    const container = screen.getByRole('textbox').parentElement;
    expect(container).toHaveClass('custom-class');
  });

  it('has transparent background', () => {
    const onChange = vi.fn();
    render(<TextArea value="" onChange={onChange} />);
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveClass('bg-transparent');
  });

  it('has 32px border radius', () => {
    const onChange = vi.fn();
    render(<TextArea value="" onChange={onChange} />);
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveClass('rounded-[32px]');
  });

  it('has Lead border color', () => {
    const onChange = vi.fn();
    render(<TextArea value="" onChange={onChange} />);
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveClass('border-[var(--color-lead)]');
  });

  it('has Mercury Blue focus ring', () => {
    const onChange = vi.fn();
    render(<TextArea value="" onChange={onChange} />);
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveClass('focus:ring-[var(--color-mercury-blue)]');
  });

  it('has correct font size and weight', () => {
    const onChange = vi.fn();
    render(<TextArea value="" onChange={onChange} />);
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveClass('text-[16px]');
    expect(textarea).toHaveClass('font-normal');
  });

  it('has Starlight text color', () => {
    const onChange = vi.fn();
    render(<TextArea value="" onChange={onChange} />);
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveClass('text-[var(--color-starlight)]');
  });

  it('has Silver placeholder color', () => {
    const onChange = vi.fn();
    render(<TextArea value="" onChange={onChange} />);
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveClass('placeholder:text-[var(--color-silver)]');
  });

  it('generates unique id when not provided', () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <TextArea value="" onChange={onChange} label="Field 1" />
    );
    
    const textarea1 = screen.getByRole('textbox');
    const id1 = textarea1.getAttribute('id');
    
    rerender(<TextArea value="" onChange={onChange} label="Field 2" />);
    
    const textarea2 = screen.getByRole('textbox');
    const id2 = textarea2.getAttribute('id');
    
    expect(id1).toBeTruthy();
    expect(id2).toBeTruthy();
    expect(id1).not.toBe(id2);
  });

  it('supports custom rows prop', () => {
    const onChange = vi.fn();
    render(<TextArea value="" onChange={onChange} rows={6} />);
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveAttribute('rows', '6');
  });

  it('defaults to 4 rows when rows prop is not provided', () => {
    const onChange = vi.fn();
    render(<TextArea value="" onChange={onChange} />);
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveAttribute('rows', '4');
  });

  it('has vertical resize only', () => {
    const onChange = vi.fn();
    render(<TextArea value="" onChange={onChange} />);
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveClass('resize-y');
  });

  it('handles multi-line text input', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TextArea value="" onChange={onChange} />);
    
    const textarea = screen.getByRole('textbox');
    await user.type(textarea, 'Line 1{Enter}Line 2');
    
    expect(onChange).toHaveBeenCalled();
    // Verify onChange was called multiple times (once per character)
    expect(onChange.mock.calls.length).toBeGreaterThan(1);
  });

  it('applies same styling as TextInput', () => {
    const onChange = vi.fn();
    render(<TextArea value="" onChange={onChange} />);
    
    const textarea = screen.getByRole('textbox');
    
    // Verify all key styling classes match TextInput
    expect(textarea).toHaveClass('bg-transparent');
    expect(textarea).toHaveClass('border');
    expect(textarea).toHaveClass('border-[var(--color-lead)]');
    expect(textarea).toHaveClass('rounded-[32px]');
    expect(textarea).toHaveClass('px-5');
    expect(textarea).toHaveClass('py-3');
    expect(textarea).toHaveClass('text-[16px]');
    expect(textarea).toHaveClass('font-normal');
    expect(textarea).toHaveClass('text-[var(--color-starlight)]');
    expect(textarea).toHaveClass('placeholder:text-[var(--color-silver)]');
    expect(textarea).toHaveClass('transition-all');
    expect(textarea).toHaveClass('duration-200');
    expect(textarea).toHaveClass('focus:outline-none');
    expect(textarea).toHaveClass('focus:ring-2');
    expect(textarea).toHaveClass('focus:ring-[var(--color-mercury-blue)]');
    expect(textarea).toHaveClass('focus:border-transparent');
    expect(textarea).toHaveClass('disabled:opacity-50');
    expect(textarea).toHaveClass('disabled:cursor-not-allowed');
  });
});
