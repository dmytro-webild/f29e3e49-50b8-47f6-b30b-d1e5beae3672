type LegacyGrailMarkProps = {
  className?: string;
};

export default function LegacyGrailMark({ className = "size-8" }: LegacyGrailMarkProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="none"
      className={className}
    >
      <circle
        cx="20"
        cy="20"
        r="17.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle
        cx="20"
        cy="20"
        r="14.5"
        stroke="currentColor"
        strokeWidth="0.75"
        opacity="0.55"
      />
      <path
        d="M20 31.5V16.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M20 22.5C16.8 21.8 14 19.6 12.2 16.2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M20 22.5C23.2 21.8 26 19.6 27.8 16.2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M20 19.2C18 17.6 16.4 15.6 15.2 13.4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M20 19.2C22 17.6 23.6 15.6 24.8 13.4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M11 16.2C13.6 12.8 16.6 11.4 20 11.4C23.4 11.4 26.4 12.8 29 16.2"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M16.2 31.4C17.4 30.2 18.7 29.8 20 29.8C21.3 29.8 22.6 30.2 23.8 31.4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
