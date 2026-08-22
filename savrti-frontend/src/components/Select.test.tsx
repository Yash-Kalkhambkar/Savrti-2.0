import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Select, SelectOption } from './Select';

describe('Select', () => {
  const mockOptions: SelectOption[] = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];

  it('renders with correct value', () => {
    const onChange = vi.fn();
    render(
      <Select value="option1" onChange={onChange} options={mockOptions} />
    );
    
    const select = screen.getByRole('combobox');
    expect(select).toBeInTheDocument();
    expect(select).toHaveValue('option1');
  });

  it('calls onChange when value changes', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Select value="option1" onChange={onChange} options={mockOptions} />
    );
    
    const select = screen.getByRole('combobox');
    await user.selectOptions(select, 'option2');
    
    expect(onChange).toHaveBeenCalled();
    expect(onChange).toHaveBeenCalledWith('option2');
  });

  it('renders all options', () => {
    const onChange = vi.fn();
    render(
      <Select value="" onChange={onChange} options={mockOptions} />
    );
    
    const option1 = screen.getByRole('option', { name: 'Option 1' });
    const option2 = screen.getByRole('option', { name: 'Option 2' });
    const option3 = screen.getByRole('option', { name: 'Option 3' });
    
    expect(option1).toBeInTheDocument();
    expect(option2).toBeInTheDocument();
    expect(option3).toBeInTheDocument();
  });

  it('displays placeholder when provided', () => {
    const onChange = vi.fn();
    render(
      <Select
        value=""
        onChange={onChange}
        options={mockOptions}
        placeholder="Select an option"
      />
    );
    
    const placeholder = screen.getByRole('option', { name: 'Select an option' });
    expect(placeholder).toBeInTheDocument();
    expect(placeholder).toHaveAttribute('disabled');
  });

  it('renders with label', () => {
    const onChange = vi.fn();
    render(
      <Select
        value=""
        onChange={onChange}
        options={mockOptions}
        label="Choose Option"
        id="select-input"
      />
    );
    
    const label = screen.getByText('Choose Option');
    expect(label).toBeInTheDocument();
    expect(label).toHaveAttribute('for', 'select-input');
  });

  it('associates label with select', () => {
    const onChange = vi.fn();
    render(
      <Select
        value=""
        onChange={onChange}
        options={mockOptions}
        label="Plant Type"
        id="plant-type-select"
      />
    );
    
    const select = screen.getByRole('combobox');
    expect(select).toHaveAttribute('id', 'plant-type-select');
  });

  it('shows error message when error prop is provided', () => {
    const onChange = vi.fn();
    render(
      <Select
        value=""
        onChange={onChange}
        options={mockOptions}
        error="This field is required"
      />
    );
    
    const errorMessage = screen.getByRole('alert');
    expect(errorMessage).toBeInTheDocument();
    expect(errorMessage).toHaveTextContent('This field is required');
  });

  it('is disabled when disabled prop is true', () => {
    const onChange = vi.fn();
    render(
      <Select
        value=""
        onChange={onChange}
        options={mockOptions}
        disabled={true}
      />
    );
    
    const select = screen.getByRole('combobox');
    expect(select).toBeDisabled();
  });

  it('applies custom className', () => {
    const onChange = vi.fn();
    render(
      <Select
        value=""
        onChange={onChange}
        options={mockOptions}
        className="custom-class"
      />
    );
    
    const container = screen.getByRole('combobox').parentElement;
    expect(container).toHaveClass('custom-class');
  });

  it('has Graphite background', () => {
    const onChange = vi.fn();
    render(
      <Select value="" onChange={onChange} options={mockOptions} />
    );
    
    const select = screen.getByRole('combobox');
    expect(select).toHaveClass('bg-[var(--color-graphite)]');
  });

  it('has 32px border radius', () => {
    const onChange = vi.fn();
    render(
      <Select value="" onChange={onChange} options={mockOptions} />
    );
    
    const select = screen.getByRole('combobox');
    expect(select).toHaveClass('rounded-[32px]');
  });

  it('has Lead border color', () => {
    const onChange = vi.fn();
    render(
      <Select value="" onChange={onChange} options={mockOptions} />
    );
    
    const select = screen.getByRole('combobox');
    expect(select).toHaveClass('border-[var(--color-lead)]');
  });

  it('has Mercury Blue focus ring', () => {
    const onChange = vi.fn();
    render(
      <Select value="" onChange={onChange} options={mockOptions} />
    );
    
    const select = screen.getByRole('combobox');
    expect(select).toHaveClass('focus:ring-[var(--color-mercury-blue)]');
  });

  it('has correct font size and weight', () => {
    const onChange = vi.fn();
    render(
      <Select value="" onChange={onChange} options={mockOptions} />
    );
    
    const select = screen.getByRole('combobox');
    expect(select).toHaveClass('text-[16px]');
    expect(select).toHaveClass('font-normal');
  });

  it('has Starlight text color', () => {
    const onChange = vi.fn();
    render(
      <Select value="" onChange={onChange} options={mockOptions} />
    );
    
    const select = screen.getByRole('combobox');
    expect(select).toHaveClass('text-[var(--color-starlight)]');
  });

  it('has cursor pointer', () => {
    const onChange = vi.fn();
    render(
      <Select value="" onChange={onChange} options={mockOptions} />
    );
    
    const select = screen.getByRole('combobox');
    expect(select).toHaveClass('cursor-pointer');
  });

  it('generates unique id when not provided', () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <Select
        value=""
        onChange={onChange}
        options={mockOptions}
        label="Field 1"
      />
    );
    
    const select1 = screen.getByRole('combobox');
    const id1 = select1.getAttribute('id');
    
    rerender(
      <Select
        value=""
        onChange={onChange}
        options={mockOptions}
        label="Field 2"
      />
    );
    
    const select2 = screen.getByRole('combobox');
    const id2 = select2.getAttribute('id');
    
    expect(id1).toBeTruthy();
    expect(id2).toBeTruthy();
    expect(id1).not.toBe(id2);
  });

  it('renders empty options array without errors', () => {
    const onChange = vi.fn();
    render(<Select value="" onChange={onChange} options={[]} />);
    
    const select = screen.getByRole('combobox');
    expect(select).toBeInTheDocument();
  });

  it('handles option selection correctly', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Select value="option1" onChange={onChange} options={mockOptions} />
    );
    
    const select = screen.getByRole('combobox');
    await user.selectOptions(select, 'option3');
    
    expect(onChange).toHaveBeenCalledWith('option3');
  });

  it('label has correct styling', () => {
    const onChange = vi.fn();
    render(
      <Select
        value=""
        onChange={onChange}
        options={mockOptions}
        label="Test Label"
      />
    );
    
    const label = screen.getByText('Test Label');
    expect(label).toHaveClass('text-[14px]');
    expect(label).toHaveClass('font-medium');
    expect(label).toHaveClass('text-[var(--color-starlight)]');
  });

  it('error message has correct styling', () => {
    const onChange = vi.fn();
    render(
      <Select
        value=""
        onChange={onChange}
        options={mockOptions}
        error="Error message"
      />
    );
    
    const errorMessage = screen.getByRole('alert');
    expect(errorMessage).toHaveClass('text-[12px]');
    expect(errorMessage).toHaveClass('text-[var(--color-silver)]');
  });

  // Focus state tests
  it('receives focus on click', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Select value="" onChange={onChange} options={mockOptions} />);

    const select = screen.getByRole('combobox');
    await user.click(select);

    expect(select).toHaveFocus();
  });

  it('receives focus via keyboard Tab', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Select value="" onChange={onChange} options={mockOptions} />);

    await user.tab();

    const select = screen.getByRole('combobox');
    expect(select).toHaveFocus();
  });

  it('has all Mercury Blue focus ring classes applied', () => {
    const onChange = vi.fn();
    render(<Select value="" onChange={onChange} options={mockOptions} />);

    const select = screen.getByRole('combobox');
    expect(select).toHaveClass('focus:ring-2');
    expect(select).toHaveClass('focus:ring-[var(--color-mercury-blue)]');
    expect(select).toHaveClass('focus:outline-none');
    expect(select).toHaveClass('focus:border-transparent');
  });

  // Accessibility (aria attributes) tests - Requirements 2.12, 12.7
  it('sets aria-invalid when error prop is provided', () => {
    const onChange = vi.fn();
    render(
      <Select
        value=""
        onChange={onChange}
        options={mockOptions}
        error="Selection required"
      />
    );

    const select = screen.getByRole('combobox');
    expect(select).toHaveAttribute('aria-invalid', 'true');
  });

  it('does not set aria-invalid when there is no error', () => {
    const onChange = vi.fn();
    render(<Select value="" onChange={onChange} options={mockOptions} />);

    const select = screen.getByRole('combobox');
    expect(select).not.toHaveAttribute('aria-invalid');
  });

  it('sets aria-describedby pointing to the error message element', () => {
    const onChange = vi.fn();
    render(
      <Select
        value=""
        onChange={onChange}
        options={mockOptions}
        id="my-select"
        error="Please select an option"
      />
    );

    const select = screen.getByRole('combobox');
    const errorId = select.getAttribute('aria-describedby');
    expect(errorId).toBeTruthy();

    const errorElement = document.getElementById(errorId!);
    expect(errorElement).toBeInTheDocument();
    expect(errorElement).toHaveTextContent('Please select an option');
  });

  it('does not set aria-describedby when no error is present', () => {
    const onChange = vi.fn();
    render(<Select value="" onChange={onChange} options={mockOptions} />);

    const select = screen.getByRole('combobox');
    expect(select).not.toHaveAttribute('aria-describedby');
  });

  it('does not call onChange when disabled', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Select value="" onChange={onChange} options={mockOptions} disabled />
    );

    const select = screen.getByRole('combobox');
    // Disabled selects cannot be interacted with
    expect(select).toBeDisabled();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('placeholder option is not selectable', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Select
        value=""
        onChange={onChange}
        options={mockOptions}
        placeholder="Choose one"
      />
    );

    const placeholderOption = screen.getByRole('option', { name: 'Choose one' });
    expect(placeholderOption).toBeDisabled();
  });
});
