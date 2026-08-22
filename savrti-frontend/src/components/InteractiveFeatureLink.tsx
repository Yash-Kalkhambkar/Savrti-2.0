import React from 'react';

export interface InteractiveFeatureLinkProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export const InteractiveFeatureLink: React.FC<InteractiveFeatureLinkProps> = ({
  children,
  onClick,
  className = '',
}) => {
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
        bg-transparent
        text-[var(--color-starlight)]
        text-[21px]
        font-medium
        border-b
        border-[var(--color-lead)]
        pb-6
        ${onClick ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--color-mercury-blue)]' : ''}
        ${className}
      `}
      style={{
        fontFamily: 'var(--font-arcadia)',
        fontWeight: 500,
      }}
    >
      {children}
    </div>
  );
};
