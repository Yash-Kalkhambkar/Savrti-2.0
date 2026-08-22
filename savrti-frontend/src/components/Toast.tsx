import React, { useEffect, useRef } from 'react';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastProps {
  message: string;
  type?: ToastType;
  duration?: number;
  onClose?: () => void;
}

/**
 * Toast notification component.
 *
 * - Background: Graphite (#272735)
 * - Success / info: Starlight text (#ededf3)
 * - Error: Silver text (#c3c3cc)
 * - Auto-dismisses after `duration` ms (default 3000ms) for success/info
 * - Error toasts persist until the user explicitly closes them (duration=0 disables auto-dismiss)
 */
export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'success',
  duration = 3000,
  onClose,
}) => {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (duration > 0 && onClose) {
      timerRef.current = setTimeout(() => {
        onClose();
      }, duration);
    }

    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, [duration, onClose]);

  const textColorClass =
    type === 'error'
      ? 'text-[var(--color-silver)]'
      : 'text-[var(--color-starlight)]';

  return (
    <div
      role="alert"
      aria-live="polite"
      data-type={type}
      className={`
        bg-[var(--color-graphite)]
        rounded-[8px]
        p-4
        flex items-start justify-between gap-3
        shadow-lg
        ${textColorClass}
      `}
      style={{ fontFamily: 'var(--font-arcadia)', fontSize: '14px' }}
    >
      <span>{message}</span>

      {onClose && (
        <button
          type="button"
          aria-label="Close notification"
          onClick={onClose}
          className="
            flex-shrink-0
            text-[var(--color-silver)]
            hover:text-[var(--color-starlight)]
            transition-colors duration-150
            focus:outline-none focus:ring-2 focus:ring-[var(--color-mercury-blue)]
            rounded
          "
        >
          {/* ✕ close icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  );
};
