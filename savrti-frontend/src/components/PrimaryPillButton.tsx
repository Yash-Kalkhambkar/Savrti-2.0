import React from 'react';

export interface PrimaryPillButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  loading?: boolean;
}

export const PrimaryPillButton: React.FC<PrimaryPillButtonProps> = ({
  children,
  onClick,
  disabled = false,
  type = 'button',
  className = '',
  loading = false,
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={`
        bg-[var(--color-mercury-blue)]
        text-[var(--color-pure-white)]
        rounded-[32px]
        px-6 py-4
        text-[16px]
        font-medium
        transition-all duration-150
        hover:brightness-110
        disabled:opacity-50
        disabled:cursor-not-allowed
        flex items-center justify-center gap-2
        ${className}
      `}
      style={{
        fontFamily: 'var(--font-arcadia)',
        fontWeight: 500,
      }}
    >
      {loading && (
        <svg
          className="animate-spin h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
};
