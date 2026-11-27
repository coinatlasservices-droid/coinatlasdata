type Props = {
  value: number; // 0-100
  label: string;
};

export default function FearGreedGauge({ value, label }: Props) {
  const v = Math.max(0, Math.min(100, value));
  // Semicircle from 180° (left) to 0° (right). Map value 0..100 -> 180..0 deg.
  const angle = 180 - (v / 100) * 180;
  const rad = (angle * Math.PI) / 180;
  const cx = 60;
  const cy = 50;
  const r = 40;
  const x = cx + r * Math.cos(rad);
  const y = cy - r * Math.sin(rad);

  const color =
    v < 25
      ? "#ea3943"
      : v < 45
      ? "#f6921a"
      : v < 55
      ? "#eab308"
      : v < 75
      ? "#84cc16"
      : "#16c784";

  return (
    <div className="flex items-center gap-2">
      <svg width="80" height="52" viewBox="0 0 120 60" aria-hidden>
        <defs>
          <linearGradient id="fng-grad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#ea3943" />
            <stop offset="35%" stopColor="#f6921a" />
            <stop offset="55%" stopColor="#eab308" />
            <stop offset="75%" stopColor="#84cc16" />
            <stop offset="100%" stopColor="#16c784" />
          </linearGradient>
        </defs>
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="url(#fng-grad)"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <line
          x1={cx}
          y1={cy}
          x2={x}
          y2={y}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-[var(--text)]"
        />
        <circle cx={cx} cy={cy} r="3.5" fill="currentColor" className="text-[var(--text)]" />
      </svg>
      <div>
        <div className="text-lg font-bold leading-none" style={{ color }}>
          {v}
        </div>
        <div className="text-[10px] uppercase tracking-wide text-[var(--text-muted)] mt-1">
          {label}
        </div>
      </div>
    </div>
  );
}
