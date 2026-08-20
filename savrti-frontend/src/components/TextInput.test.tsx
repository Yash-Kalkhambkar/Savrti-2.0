import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TextInput } from './TextInput';

describe('TextInput', () => {
  it('renders with correct text', () => {
    const onChange = vi.fn();
    render(<TextInput value="test value" onChange={onChange} />);
    
    const input = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();
    expect(input).toHaveValue('test value');
  });

  it('calls onChange when value changes', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TextInput value="" onChange={onChange} />);
    
    const input = screen.getByRole('textbox');
    await user.type(input, 'a');
    
    expect(onChange).toHaveBeenCalled();
    expect(onChange).toHaveBeenCalledWith('a');
  });

  it('displays placeholder text', () => {
    const onChange = vi.fn();
    render(
      <TextInput
        value=""
        onChange={onChange}
        placeholder="Enter your name"
      />
    );
    
    const input = screen.getByPlaceholderText('Enter your name');
    expect(input).toBeInTheDocument();
  });

  it('renders with label', () => {
    const onChange = vi.fn();
    render(
      <TextInput
        value=""
        onChange={onChange}
        label="Username"
        id="username-input"
      />
    );
    
    const label = screen.getByText('Username');
    expect(label).toBeInTheDocument();
    expect(label).toHaveAttribute('for', 'username-input');
  });

  it('associates label with input', () => {
    const onChange = vi.fn();
    render(
      <TextInput
        value=""
        onChange={onChange}
        label="Email"
        id="email-input"
      />
    );
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('id', 'email-input');
  });

  it('shows error message when error prop is provided', () => {
    const onChange = vi.fn();
    render(
      <TextInput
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
    render(<TextInput value="" onChange={onChange} disabled={true} />);
    
    const input = screen.getByRole('textbox');
    expect(input).toBeDisabled();
  });

  it('supports different input types', () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <TextInput value="" onChange={onChange} type="email" />
    );
    
    let input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('type', 'email');
    
    rerender(<TextInput value="" onChange={onChange} type="password" />);
    input = screen.getByDisplayValue('');
    expect(input).toHaveAttribute('type', 'password');
  });

  it('applies custom className', () => {
    const onChange = vi.fn();
    render(
      <TextInput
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
    render(<TextInput value="" onChange={onChange} />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('bg-transparent');
  });

  it('has 32px border radius', () => {
    const onChange = vi.fn();
    render(<TextInput value="" onChange={onChange} />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('rounded-[32px]');
  });

  it('has Lead border color', () => {
    const onChange = vi.fn();
    render(<TextInput value="" onChange={onChange} />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('border-[var(--color-lead)]');
  });

  it('has Mercury Blue focus ring', () => {
    const onChange = vi.fn();
    render(<TextInput value="" onChange={onChange} />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('focus:ring-[var(--color-mercury-blue)]');
  });

  it('has correct font size and weight', () => {
    const onChange = vi.fn();
    render(<TextInput value="" onChange={onChange} />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('text-[16px]');
    expect(input).toHaveClass('font-normal');
  });

  it('has Starlight text color', () => {
    const onChange = vi.fn();
    render(<TextInput value="" onChange={onChange} />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('text-[var(--color-starlight)]');
  });

  it('has Silver placeholder color', () => {
    const onChange = vi.fn();
    render(<TextInput value="" onChange={onChange} />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('placeholder:text-[var(--color-silver)]');
  });

  it('generates unique id when not provided', () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <TextInput value="" onChange={onChange} label="Field 1" />
    );
    
    const input1 = screen.getByRole('textbox');
    const id1 = input1.getAttribute('id');
    
    rerender(<TextInput value="" onChange={onChange} label="Field 2" />);
    
    const input2 = screen.getByRole('textbox');
    const id2 = input2.getAttribute('id');
    
    expect(id1).toBeTruthy();
    expect(id2).toBeTruthy();
    expect(id1).not.toBe(id2);
  });
});
