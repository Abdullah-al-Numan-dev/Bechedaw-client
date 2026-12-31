"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Empty } from "./Parts";

interface Props {
  title: string;
  data: object[];
  xKey: string;
  yKey: string;
}

export function BarCard({ title, data, xKey, yKey }: Props) {
  return (
    <section className="min-w-0 rounded-xl border bg-card p-4">
      <h2 className="mb-4 text-lg">{title}</h2>
      {data.length ? (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey={xKey} fontSize={12} />
            <YAxis allowDecimals={false} fontSize={12} />
            <Tooltip />
            <Bar dataKey={yKey} fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      ) : <Empty>No data yet.</Empty>}
    </section>
  );
}
