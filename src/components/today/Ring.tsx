export function Ring({ value, max, children, size = 140, stroke = 14, color = "primary" }: { value: number; max: number; children?: React.ReactNode; size?: number; stroke?: number; color?: "primary" | "success" | "rest" }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, pct = Math.min(1, Math.max(0, value / max));
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--muted)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={`var(--${color})`} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}
