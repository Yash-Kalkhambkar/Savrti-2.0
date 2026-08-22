import React from 'react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  label?: string;
  className?: string;
  id?: string;
}

export const Select: React.FC<SelectProps> = ({
  value,
  onChange,
  options,
  placeholder,
  disabled = false,
  error,
  label,
  className = '',
  id,
}) => {
  const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;
  const errorId = error ? `${selectId}-error` : undefined;

  return (
    <div className={`flex flex-col ${className}`}>
      {label && (
        <label
          htmlFor={selectId}
          className="mb-2 text-[14px] font-medium text-[var(--color-starlight)]"
          style={{ fontWeight: 500 }}
        >
          {label}
        </label>
      )}
      <select
        id={selectId}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        className={`
          bg-[var(--color-graphite)]
          border border-[var(--color-lead)]
          rounded-[32px]
          px-5 py-3
          text-[16px] font-normal
          text-[var(--color-starlight)]
          transition-all duration-200
          focus:outline-none
          focus:ring-2
          focus:ring-[var(--color-mercury-blue)]
          focus:border-transparent
          disabled:opacity-50
          disabled:cursor-not-allowed
          cursor-pointer
          ${error ? 'border-[var(--color-silver)]' : ''}
        `}
        style={{
          fontFamily: 'var(--font-arcadia)',
          fontWeight: 400,
        }}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <span
          id={errorId}
          className="mt-2 text-[12px] text-[var(--color-silver)]"
          role="alert"
          style={{ fontWeight: 400 }}
        >
          {error}
        </span>
      )}
    </div>
  );
};
