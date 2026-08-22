import React from 'react';

export interface SecondaryPillButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export const SecondaryPillButton: React.FC<SecondaryPillButtonProps> = ({
  children,
  onClick,
  disabled = false,
  type = 'button',
  className = '',
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        bg-[rgba(205,221,255,0.2)]
        text-[var(--color-starlight)]
        rounded-[40px]
        px-5 py-2
        text-[16px]
        font-normal
        transition-all duration-150
        hover:bg-[rgba(205,221,255,0.3)]
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${className}
      `}
      style={{
        fontFamily: 'var(--font-arcadia)',
        fontWeight: 400,
      }}
    >
      {children}
    </button>
  );
};
