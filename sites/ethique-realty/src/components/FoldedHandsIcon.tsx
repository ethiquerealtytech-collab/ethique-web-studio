type Props = {
  className?: string;
};

/**
 * Folded-hands / namaste mark for list bullets.
 * Simple line icon, inherits currentColor.
 */
export function FoldedHandsIcon({ className = "h-4 w-4" }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      {/* Left palm + fingers */}
      <path
        d="M11.2 21.2c-2.4-.35-4.15-2.1-4.5-4.45-.25-1.7.35-3.35 1.55-4.4.55-.5 1.2-.85 1.9-1.05V7.6c0-.9.55-1.7 1.4-2 .55-.2 1.15 0 1.5.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right palm + fingers */}
      <path
        d="M12.8 21.2c2.4-.35 4.15-2.1 4.5-4.45.25-1.7-.35-3.35-1.55-4.4-.55-.5-1.2-.85-1.9-1.05V7.6c0-.9-.55-1.7-1.4-2-.55-.2-1.15 0-1.5.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Meeting line */}
      <path
        d="M12 6.2v15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Wrist folds */}
      <path
        d="M8.4 17.4c1.1.55 2.35.85 3.6.85M15.6 17.4c-1.1.55-2.35.85-3.6.85"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}
