export function MovementBar({ change, max }: { change: number; max: number }) {
  const width = max > 0 ? Math.min(50, Math.abs(change) / max * 50) : 0;
  return <span className="movement-bar" aria-hidden="true">
    <i className={change < 0 ? "movement-loss" : "movement-gain"} style={{ width: width + "%" }}/>
  </span>;
}
