"use client";

import { Bar, BarChart, ResponsiveContainer, Tooltip } from "recharts";
import { money } from "@/lib/utils/format";
import type { Currency, HistoryPoint } from "@/types/market";

const volumeDate = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });

export function VolumePlot({ points, currency }: { points: HistoryPoint[]; currency: Currency }) {
  const step = Math.max(1, Math.ceil(points.length / 32));
  const data = points.filter((_, index) => index % step === 0 && points[index].volume !== null);
  if (!data.length) return <p className="muted">Volume history is unavailable for this range.</p>;
  return (
    <div className="volume-plot" role="group" aria-label="Historical trading volume">
      <ResponsiveContainer width="100%" height={100} minWidth={0}>
        <BarChart data={data} barCategoryGap="22%" accessibilityLayer>
          <Tooltip cursor={{ fill: "var(--hover)" }} isAnimationActive={false}
            content={({ active, payload }) => {
              const point = payload?.[0]?.payload as HistoryPoint | undefined;
              return active && point ? <div className="volume-tooltip"><span>{volumeDate.format(point.time)} UTC</span><strong>{money(point.volume, currency, true)}</strong></div> : null;
            }}/>
          <Bar dataKey="volume" name="Volume" fill="var(--lilac)" opacity={0.74} radius={[2, 2, 0, 0]} isAnimationActive={false}/>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
