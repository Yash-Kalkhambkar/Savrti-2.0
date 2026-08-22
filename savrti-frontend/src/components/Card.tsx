import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverable = false,
  onClick,
}) => {
  const isInteractive = hoverable || !!onClick;

  return (
    <div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`
        bg-[var(--color-graphite)]
        rounded-none
        p-6
        ${isInteractive ? 'transition-all duration-200 hover:brightness-110 cursor-pointer' : ''}
        ${onClick ? 'focus:outline-none focus:ring-2 focus:ring-[var(--color-mercury-blue)]' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};
