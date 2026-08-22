import React from 'react';

export interface TextAreaProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  disabled?: boolean;
  error?: string;
  label?: string;
  className?: string;
  id?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({
  value,
  onChange,
  placeholder,
  rows = 4,
  disabled = false,
  error,
  label,
  className = '',
  id,
}) => {
  const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
  const errorId = error ? `${textareaId}-error` : undefined;

  return (
    <div className={`flex flex-col ${className}`}>
      {label && (
        <label
          htmlFor={textareaId}
          className="mb-2 text-[14px] font-medium text-[var(--color-starlight)]"
          style={{ fontWeight: 500 }}
        >
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        className={`
          bg-transparent
          border border-[var(--color-lead)]
          rounded-[32px]
          px-5 py-3
          text-[16px] font-normal
          text-[var(--color-starlight)]
          placeholder:text-[var(--color-silver)]
          transition-all duration-200
          focus:outline-none
          focus:ring-2
          focus:ring-[var(--color-mercury-blue)]
          focus:border-transparent
          disabled:opacity-50
          disabled:cursor-not-allowed
          resize-y
          ${error ? 'border-[var(--color-silver)]' : ''}
        `}
        style={{
          fontFamily: 'var(--font-arcadia)',
          fontWeight: 400,
        }}
      />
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
