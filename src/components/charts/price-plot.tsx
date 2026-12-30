"use client";

import { useId, useState } from "react";
import { money } from "@/lib/utils/format";
import type { Currency, HistoryPoint, Range } from "@/types/market";

const height = 215;
const width = 700;
const dateShort = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" });
const dateLong = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });
const timeShort = new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit", timeZone: "UTC" });

export function PricePlot({ points, currency, range, label, preview = false }: {
  points: HistoryPoint[]; currency: Currency; range: Range; label: string; preview?: boolean;
}) {
  const gradient = useId();
  const [active, setActive] = useState<number | null>(null);
  if (points.length < 2) return <div className="plot-empty">Price history is unavailable for this range.</div>;
  let low = Infinity;
  let high = -Infinity;
  for (const point of points) {
    low = Math.min(low, point.price);
    high = Math.max(high, point.price);
  }
  const padding = (high - low) * 0.12 || Math.max(0.00001, high * 0.002);
  low = Math.max(0, low - padding);
  high += padding;
  const start = points[0].time;
  const duration = points[points.length - 1].time - start || 1;
  const x = (point: HistoryPoint) => (point.time - start) / duration * (width - 4) + 2;
  const y = (price: number) => height - (price - low) / (high - low) * (height - 4) - 2;
  const line = points.map((point, index) => (index ? "L" : "M") + x(point).toFixed(2) + " " + y(point.price).toFixed(2)).join(" ");
  const fill = line + " L" + (width - 2) + " " + height + " L2 " + height + " Z";
  const ticks = [0, 1, 2, 3, 4];
  const xTicks = [0, 0.25, 0.5, 0.75, 1].map((part) => points[Math.round((points.length - 1) * part)]);
  const focus = active === null ? null : points[Math.min(active, points.length - 1)];
  const last = points[points.length - 1];
  const activeX = focus ? x(focus) / width * 100 : 0;

  return (
    <div className={"price-plot" + (preview ? " preview-plot" : "")}>
      <div className="plot-interaction" role="group" tabIndex={0} aria-label={label + ". Use left and right arrow keys to inspect prices."}
        onPointerMove={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          const time = start + (event.clientX - box.left) / box.width * duration;
          let left = 0;
          let right = points.length - 1;
          while (left < right) {
            const center = Math.floor((left + right) / 2);
            if (points[center].time < time) left = center + 1;
            else right = center;
          }
          if (left > 0 && Math.abs(points[left - 1].time - time) < Math.abs(points[left].time - time)) left--;
          setActive(left);
        }}
        onPointerLeave={() => setActive(null)} onBlur={() => setActive(null)}
        onKeyDown={(event) => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End", "Escape"].includes(event.key)) return;
          event.preventDefault();
          if (event.key === "Escape") setActive(null);
          else if (event.key === "Home") setActive(0);
          else if (event.key === "End") setActive(points.length - 1);
          else setActive((value) => Math.min(points.length - 1, Math.max(0, (value ?? (event.key === "ArrowLeft" ? points.length : -1)) + (event.key === "ArrowLeft" ? -1 : 1))));
        }}>
        <svg className="plot-svg" viewBox={"0 0 " + width + " " + height} preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--chart)" stopOpacity=".24"/>
              <stop offset="100%" stopColor="var(--chart)" stopOpacity=".025"/>
            </linearGradient>
          </defs>
          {ticks.map((tick) => <line key={tick} x1="0" x2={width} y1={tick * height / 4} y2={tick * height / 4} stroke="var(--grid)" vectorEffect="non-scaling-stroke"/>)}
          <path d={fill} fill={"url(#" + gradient + ")"}/>
          <path d={line} fill="none" stroke="var(--chart)" strokeWidth="1.8" vectorEffect="non-scaling-stroke" strokeLinejoin="round"/>
          {focus ? <line x1={x(focus)} x2={x(focus)} y1="0" y2={height} stroke="var(--muted)" strokeDasharray="4 4" vectorEffect="non-scaling-stroke"/> : null}
        </svg>
        <span className="plot-point" style={{ left: (focus ? activeX : x(last) / width * 100) + "%", top: y((focus ?? last).price) / height * 100 + "%" }}/>
        {focus ? (
          <div className={"plot-tooltip" + (activeX > 53 ? " tooltip-left" : "")} style={{ left: activeX + "%" }}>
            <span>{dateLong.format(focus.time)} UTC</span><strong>{money(focus.price, currency)}</strong>
          </div>
        ) : null}
        <span className="sr-only" aria-live="polite">{focus ? dateLong.format(focus.time) + " UTC, " + money(focus.price, currency) : ""}</span>
      </div>
      <div className="plot-y" aria-hidden="true">{ticks.map((tick) => <span key={tick}>{money(high - (high - low) * tick / 4, currency, high >= 1_000)}</span>)}</div>
      <div className="plot-x" aria-hidden="true">{xTicks.map((point, index) => <span key={index}>{(range === "24H" ? timeShort : dateShort).format(point.time)}</span>)}</div>
    </div>
  );
}

export function Sparkline({ points, negative = false, width = 104, height = 32 }: {
  points: number[]; negative?: boolean; width?: number; height?: number;
}) {
  if (points.length < 2) return <span className="muted">—</span>;
  const low = Math.min(...points);
  const high = Math.max(...points);
  const path = points.map((value, index) =>
    (index ? "L" : "M") + (index / (points.length - 1) * width).toFixed(1) + " "
      + (height - 2 - (high === low ? 0.5 : (value - low) / (high - low)) * (height - 4)).toFixed(1)).join(" ");
  return <svg width={width} height={height} viewBox={"0 0 " + width + " " + height} className={negative ? "spark down" : "spark up"} aria-hidden="true">
    <path d={path} stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round" strokeLinecap="round"/>
  </svg>;
}
