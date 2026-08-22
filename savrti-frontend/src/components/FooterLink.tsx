import React from 'react';
import { Link } from 'react-router-dom';

export interface FooterLinkProps {
  to: string;
  children: React.ReactNode;
  className?: string;
}

export const FooterLink: React.FC<FooterLinkProps> = ({
  to,
  children,
  className = '',
}) => {
  return (
    <Link
      to={to}
      className={`
        bg-transparent
        text-[var(--color-silver)]
        text-[14px]
        font-normal
        transition-all duration-150
        hover:brightness-125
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
