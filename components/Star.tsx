// The four-point sparkle from the logo.
export default function Star({ className = "star" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 0c.7 6.4 3.2 10.4 12 12-8.8 1.6-11.3 5.6-12 12-.7-6.4-3.2-10.4-12-12C8.8 10.4 11.3 6.4 12 0z" />
    </svg>
  );
}
