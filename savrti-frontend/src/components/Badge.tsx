import React from 'react';

export type BadgeStatus = 'available' | 'pending' | 'traded' | 'approved' | 'rejected';

export interface BadgeProps {
  children: React.ReactNode;
  status: BadgeStatus;
  className?: string;
}

/**
 * Status Color Mapping (Mercury token-compliant):
 *
 * AVAILABLE  → Ghost Blue (#cdddff) at 15% opacity bg, Ghost Blue text
 * PENDING    → Starlight (#ededf3) at 10% opacity bg, Silver (#c3c3cc) text
 * TRADED     → Lead (#70707d) at 20% opacity bg, Lead text
 * REJECTED   → Lead (#70707d) at 20% opacity bg, Lead text
 * APPROVED   → Mercury Blue (#5266eb) at 15% opacity bg, Ghost Blue (#cdddff) text
 */
const statusStyles: Record<BadgeStatus, string> = {
  available: 'bg-[rgba(205,221,255,0.15)] text-[var(--color-ghost-blue)]',
  pending: 'bg-[rgba(237,237,243,0.10)] text-[var(--color-silver)]',
  traded: 'bg-[rgba(112,112,125,0.20)] text-[var(--color-lead)]',
  approved: 'bg-[rgba(82,102,235,0.15)] text-[var(--color-ghost-blue)]',
  rejected: 'bg-[rgba(112,112,125,0.20)] text-[var(--color-lead)]',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  status,
  className = '',
}) => {
  return (
    <span
      className={`
        inline-block
        rounded-[16px]
        px-3 py-1
        text-[12px]
        font-medium
        ${statusStyles[status]}
        ${className}
      `}
      style={{ fontFamily: 'var(--font-arcadia)' }}
      data-status={status}
    >
      {children}
    </span>
  );
};
