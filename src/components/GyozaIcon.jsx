export default function GyozaIcon({ className, strokeWidth = 1.7 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.2 14.2c1.4-5.4 14.2-5.4 15.6 0-1.6 4.4-14 4.4-15.6 0Z" />
      <path d="M8 12.4c.35-1.5.7-1.5 1.05 0" />
      <path d="M11.45 11.7c.35-1.7.75-1.7 1.1 0" />
      <path d="M14.95 12.4c.35-1.5.7-1.5 1.05 0" />
    </svg>
  );
}
