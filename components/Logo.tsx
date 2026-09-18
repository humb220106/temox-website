export default function Logo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect x="1" y="1" width="38" height="38" fill="#0B2545" />
      <path d="M9 12h22v5h-8.3v14h-5.4V17H9z" fill="#FFFFFF" />
      <rect x="22.7" y="24" width="9.3" height="9.3" fill="#1E88E5" />
    </svg>
  );
}
