type Props = { value: number };

export default function AltSeasonBar({ value }: Props) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="mt-2">
      <div className="relative h-1.5 rounded-full overflow-hidden bg-gradient-to-r from-brand-500 via-yellow-400 to-positive">
        <div
          className="absolute -top-1 w-0.5 h-3.5 bg-[var(--text)] rounded-full"
          style={{ left: `calc(${v}% - 1px)` }}
        />
      </div>
      <div className="flex justify-between text-[10px] text-[var(--text-muted)] mt-1.5">
        <span>Bitcoin</span>
        <span>Altcoin</span>
      </div>
    </div>
  );
}
