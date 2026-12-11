interface ToothIconProps {
  className?: string;
}

/** Minimal gold tooth glyph for service badges. */
export default function ToothIcon({ className = '' }: ToothIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden className={className}>
      <path d="M16 2.6c-6.2 0-10.3 4.7-10.3 9.9 0 3.5 1.7 5.8 3 8.6 1.2 2.6 1.7 5.5 2.4 8.2.2 1 1.6 1 1.9 0 .6-1.9 1-4.7 1.7-6.7.3-.9 1.4-1.6 3.3-1.6s3 .7 3.3 1.6c.7 2 1.1 4.8 1.7 6.7.3 1 1.7 1 1.9 0 .7-2.7 1.2-5.6 2.4-8.2 1.3-2.8 3-5.1 3-8.6-.1-5.2-4.1-9.9-10.3-9.9z" />
    </svg>
  );
}
