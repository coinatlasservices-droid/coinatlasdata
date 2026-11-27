type Props = {
  value: number | null | undefined;
  className?: string;
  showIcon?: boolean;
};

export default function PercentChange({ value, className = "", showIcon = true }: Props) {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return <span className="text-[var(--text-muted)]">—</span>;
  }
  const positive = value >= 0;
  const color = positive ? "text-positive" : "text-negative";
  return (
    <span className={`inline-flex items-center gap-0.5 font-medium ${color} ${className}`}>
      {showIcon && (
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
          {positive ? (
            <path d="M1 7l4-4 4 4z" fill="currentColor" />
          ) : (
            <path d="M1 3l4 4 4-4z" fill="currentColor" />
          )}
        </svg>
      )}
      {Math.abs(value).toFixed(2)}%
    </span>
  );
}
