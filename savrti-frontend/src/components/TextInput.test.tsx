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

  // Focus state tests
  it('receives focus on click', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TextInput value="" onChange={onChange} />);

    const input = screen.getByRole('textbox');
    await user.click(input);

    expect(input).toHaveFocus();
  });

  it('receives focus via keyboard Tab', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TextInput value="" onChange={onChange} />);

    await user.tab();

    const input = screen.getByRole('textbox');
    expect(input).toHaveFocus();
  });

  it('loses focus when tabbing to next element', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <>
        <TextInput value="" onChange={onChange} id="first" />
        <TextInput value="" onChange={vi.fn()} id="second" />
      </>
    );

    const inputs = screen.getAllByRole('textbox');
    await user.click(inputs[0]);
    expect(inputs[0]).toHaveFocus();

    await user.tab();
    expect(inputs[0]).not.toHaveFocus();
    expect(inputs[1]).toHaveFocus();
  });

  it('has all Mercury Blue focus ring classes applied', () => {
    const onChange = vi.fn();
    render(<TextInput value="" onChange={onChange} />);

    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('focus:ring-2');
    expect(input).toHaveClass('focus:ring-[var(--color-mercury-blue)]');
    expect(input).toHaveClass('focus:outline-none');
    expect(input).toHaveClass('focus:border-transparent');
  });

  // Accessibility (aria attributes) tests - Requirements 2.12, 12.7
  it('sets aria-invalid when error prop is provided', () => {
    const onChange = vi.fn();
    render(
      <TextInput value="" onChange={onChange} error="Required field" />
    );

    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });

  it('does not set aria-invalid when there is no error', () => {
    const onChange = vi.fn();
    render(<TextInput value="" onChange={onChange} />);

    const input = screen.getByRole('textbox');
    expect(input).not.toHaveAttribute('aria-invalid');
  });

  it('sets aria-describedby pointing to the error message element', () => {
    const onChange = vi.fn();
    render(
      <TextInput
        value=""
        onChange={onChange}
        id="my-input"
        error="This field is required"
      />
    );

    const input = screen.getByRole('textbox');
    const errorId = input.getAttribute('aria-describedby');
    expect(errorId).toBeTruthy();

    const errorElement = document.getElementById(errorId!);
    expect(errorElement).toBeInTheDocument();
    expect(errorElement).toHaveTextContent('This field is required');
  });

  it('does not set aria-describedby when no error is present', () => {
    const onChange = vi.fn();
    render(<TextInput value="" onChange={onChange} />);

    const input = screen.getByRole('textbox');
    expect(input).not.toHaveAttribute('aria-describedby');
  });

  it('label has correct styling classes', () => {
    const onChange = vi.fn();
    render(
      <TextInput value="" onChange={onChange} label="Test Label" id="styled-input" />
    );

    const label = screen.getByText('Test Label');
    expect(label).toHaveClass('text-[14px]');
    expect(label).toHaveClass('font-medium');
    expect(label).toHaveClass('text-[var(--color-starlight)]');
  });

  it('error message has correct styling classes', () => {
    const onChange = vi.fn();
    render(
      <TextInput value="" onChange={onChange} error="Error text" />
    );

    const error = screen.getByRole('alert');
    expect(error).toHaveClass('text-[12px]');
    expect(error).toHaveClass('text-[var(--color-silver)]');
  });

  it('does not call onChange when disabled', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TextInput value="" onChange={onChange} disabled />);

    const input = screen.getByRole('textbox');
    await user.type(input, 'hello');

    expect(onChange).not.toHaveBeenCalled();
  });
});
