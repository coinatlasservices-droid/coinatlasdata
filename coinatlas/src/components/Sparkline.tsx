type Props = {
  data: number[];
  width?: number;
  height?: number;
  stroke?: string;
  fill?: string;
  className?: string;
};

export default function Sparkline({
  data,
  width = 140,
  height = 44,
  stroke,
  fill,
  className,
}: Props) {
  if (!data || data.length < 2) {
    return (
      <svg width={width} height={height} className={className} aria-hidden />
    );
  }
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const step = width / (data.length - 1);

  const pts = data.map((v, i) => {
    const x = i * step;
    const y = height - ((v - min) / range) * height;
    return [x, y] as const;
  });

  const path = pts
    .map(([x, y], i) => (i === 0 ? `M${x},${y}` : `L${x},${y}`))
    .join(" ");

  const areaPath =
    path + ` L${(data.length - 1) * step},${height} L0,${height} Z`;

  const positive = data[data.length - 1] >= data[0];
  const lineColor = stroke ?? (positive ? "#16c784" : "#ea3943");
  const areaColor = fill ?? (positive ? "rgba(22,199,132,0.18)" : "rgba(234,57,67,0.16)");
  const gradId = `g-${Math.random().toString(36).slice(2, 8)}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id={gradId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={areaColor} />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path
        d={path}
        fill="none"
        stroke={lineColor}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
