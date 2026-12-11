interface IconProps {
  className?: string;
}

function Base({ className = '', children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {children}
    </svg>
  );
}

/** 01 — Braces: three banded brackets on a wire. */
export function BracesIcon({ className = '' }: IconProps) {
  return (
    <Base className={className}>
      <rect x="5" y="10.5" width="7" height="11.5" rx="2.5" />
      <rect x="12.5" y="10.5" width="7" height="11.5" rx="2.5" />
      <rect x="20" y="10.5" width="7" height="11.5" rx="2.5" />
      <line x1="2.5" y1="16.2" x2="29.5" y2="16.2" />
      <rect x="7.2" y="14.2" width="2.6" height="4" rx="0.8" fill="currentColor" stroke="none" />
      <rect x="14.7" y="14.2" width="2.6" height="4" rx="0.8" fill="currentColor" stroke="none" />
      <rect x="22.2" y="14.2" width="2.6" height="4" rx="0.8" fill="currentColor" stroke="none" />
    </Base>
  );
}

/** 02 — Whitening: a burst of sparkles. */
export function WhiteningIcon({ className = '' }: IconProps) {
  return (
    <Base className={className}>
      <path
        d="M16 3.5l2.4 6.9 6.9 2.4-6.9 2.4L16 22.1l-2.4-6.9-6.9-2.4 6.9-2.4z"
        fill="currentColor"
        stroke="none"
      />
      <path
        d="M26 19.5l1.1 3 3 1.1-3 1.1-1.1 3-1.1-3-3-1.1 3-1.1z"
        fill="currentColor"
        stroke="none"
      />
      <path
        d="M6.5 20.5l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9z"
        fill="currentColor"
        stroke="none"
      />
    </Base>
  );
}

/** 03 — Scaling: a scaler probe. */
export function ScalingIcon({ className = '' }: IconProps) {
  return (
    <Base className={className}>
      <rect x="4" y="22" width="6.5" height="6.5" rx="2.2" transform="rotate(45 7.25 25.25)" />
      <line x1="10.5" y1="21.5" x2="21" y2="11" />
      <path d="M21 11c1.8-.9 2.9-2.7 2.7-4.9" />
      <circle cx="23.4" cy="5.2" r="1" fill="currentColor" stroke="none" />
    </Base>
  );
}

/** 04 — Tooth gems: a faceted diamond. */
export function GemsIcon({ className = '' }: IconProps) {
  return (
    <Base className={className}>
      <path d="M12.5 4.5h7L23.5 12 16 27.5 8.5 12z" />
      <line x1="8.5" y1="12" x2="23.5" y2="12" />
      <path d="M12.5 4.5L16 12l3.5-7.5" strokeWidth={1.5} />
      <line x1="16" y1="12" x2="16" y2="27.5" strokeWidth={1.5} />
    </Base>
  );
}

/** 05 — General care: a shield with a check. */
export function GeneralIcon({ className = '' }: IconProps) {
  return (
    <Base className={className}>
      <path d="M16 2.5l9.5 3.8v7.2c0 6.3-4.2 10.3-9.5 12-5.3-1.7-9.5-5.7-9.5-12V6.3z" />
      <path d="M12.3 15.8l2.7 2.7 5.2-5.8" />
    </Base>
  );
}

const iconsBySlug: Record<string, (props: IconProps) => React.ReactElement> = {
  braces: BracesIcon,
  'teeth-whitening': WhiteningIcon,
  'teeth-scaling': ScalingIcon,
  'tooth-gems': GemsIcon,
  'general-dental-care': GeneralIcon,
};

export function serviceIconFor(slug: string) {
  return iconsBySlug[slug] ?? GeneralIcon;
}
