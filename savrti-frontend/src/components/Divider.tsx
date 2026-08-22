import React from 'react';

export interface DividerProps {
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}

export const Divider: React.FC<DividerProps> = ({
  className = '',
  orientation = 'horizontal',
}) => {
  if (orientation === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={`
          inline-block
          self-stretch
          border-l
          border-[var(--color-lead)]
          mx-6
          ${className}
        `}
      />
    );
  }

  return (
    <hr
      role="separator"
      aria-orientation="horizontal"
      className={`
        border-0
        border-t
        border-[var(--color-lead)]
        my-6
        ${className}
      `}
    />
  );
};
