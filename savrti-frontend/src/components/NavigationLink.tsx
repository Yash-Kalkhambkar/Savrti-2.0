import React from 'react';
import { Link } from 'react-router-dom';

export interface NavigationLinkProps {
  to: string;
  children: React.ReactNode;
  active?: boolean;
  className?: string;
}

export const NavigationLink: React.FC<NavigationLinkProps> = ({
  to,
  children,
  active = false,
  className = '',
}) => {
  return (
    <Link
      to={to}
      aria-current={active ? 'page' : undefined}
      className={`
        bg-transparent
        text-[var(--color-starlight)]
        text-[16px]
        font-normal
        px-4
        py-2
        transition-all duration-150
        hover:brightness-125
        border-b-2
        ${active ? 'border-[var(--color-mercury-blue)]' : 'border-transparent'}
        ${className}
      `}
      style={{
        fontFamily: 'var(--font-arcadia)',
        fontWeight: 400,
      }}
    >
      {children}
    </Link>
  );
};
