import React, { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const rawData = [
  { week: "Week 2", goal: 3, clarity: 4, diff: 3 },
  { week: "Week 2", goal: 4, clarity: 3, diff: 4 },
  { week: "Week 2", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 2", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 2", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 3", goal: 3, clarity: 4, diff: 3 },
  { week: "Week 3", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 3", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 3", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 3", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 3", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 3", goal: 4, clarity: 3, diff: 4 },
  { week: "Week 3", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 3", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 3", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 3", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 3", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 3", goal: 4, clarity: 3, diff: 4 },
  { week: "Week 3", goal: 3, clarity: 3, diff: 4 },
  { week: "Week 3", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 3", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 3", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 3", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 3", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 4", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 5", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 5", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 5", goal: 4, clarity: 3, diff: 4 },
  { week: "Week 5", goal: 4, clarity: 3, diff: 4 },
  { week: "Week 5", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 5", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 5", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 5", goal: 4, clarity: 3, diff: 3 },
  { week: "Week 5", goal: 3, clarity: 4, diff: 3 },
  { week: "Week 5", goal: 4, clarity: 3, diff: 3 },
  { week: "Week 5", goal: 4, clarity: 4, diff: 3 },
  { week: "Week 5", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 5", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 5", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 5", goal: 4, clarity: 3, diff: 4 },
  { week: "Week 5", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 5", goal: 4, clarity: 3, diff: 4 },
  { week: "Week 6", goal: 4, clarity: 3, diff: 3 },
  { week: "Week 8", goal: 4, clarity: 4, diff: 3 },
  { week: "Week 8", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 8", goal: 3, clarity: 4, diff: 4 },
  { week: "Week 8", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 8", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 8", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 8", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 8", goal: 4, clarity: 3, diff: 4 },
  { week: "Week 8", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 8", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 8", goal: 3, clarity: 3, diff: 3 },
  { week: "Week 8", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 8", goal: 4, clarity: 3, diff: 3 },
  { week: "Week 8", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 9", goal: 3, clarity: 3, diff: 4 },
  { week: "Week 9", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 11", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 11", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 11", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 11", goal: 3, clarity: 4, diff: 3 },
  { week: "Week 11", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 11", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 11", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 11", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 11", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 11", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 11", goal: 3, clarity: 4, diff: 4 },
  { week: "Week 11", goal: 3, clarity: 4, diff: 3 },
  { week: "Week 11", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 11", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 11", goal: 4, clarity: 4, diff: 4 },
  { week: "Week 15", goal: 4, clarity: 4, diff: 4 },
];

const WEEK_ORDER = ["Week 2","Week 3","Week 4","Week 5","Week 6","Week 8","Week 9","Week 11","Week 15"];

function avg(arr: number[]) {
  if (!arr.length) return 0;
  return Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 100) / 100;
}

const weeklyData = WEEK_ORDER.map((week) => {
  const rows = rawData.filter((r) => r.week === week);
  return {
    week,
    "Goal-Oriented": avg(rows.map((r) => r.goal)),
    "Clarity": avg(rows.map((r) => r.clarity)),
    "Differentiated": avg(rows.map((r) => r.diff)),
    responses: rows.length,
  };
}).filter((d) => d.responses > 0);

const overallGoal = avg(rawData.map((r) => r.goal));
const overallClarity = avg(rawData.map((r) => r.clarity));
const overallDiff = avg(rawData.map((r) => r.diff));
const totalResponses = rawData.length;

const COLORS = {
  goal: "#6366f1",
  clarity: "#8b5cf6",
  diff: "#a78bfa",
};

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="bg-white rounded-xl border border-border p-4 text-center">
      <p className="text-xs text-muted-foreground mb-1 font-medium">{label}</p>
      <p className="text-2xl font-bold" style={{ color }}>{value.toFixed(2)}</p>
      <p className="text-xs text-muted-foreground">/ 4.0</p>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-border rounded-xl shadow-md p-3 text-sm">
        <p className="font-semibold mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: <span className="font-medium">{p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function SurveyDashboard() {
  const [chartType, setChartType] = useState<"line" | "bar">("line");

  return (
    <div className="bg-muted/30 rounded-2xl border border-border p-5 space-y-6">
      <div>
        <h3 className="font-semibold text-foreground text-base">CS 107 Weekly Feedback Survey</h3>
        <p className="text-xs text-muted-foreground mt-0.5">{totalResponses} responses across {weeklyData.length} weeks · Rated 1–4</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <StatCard label="Goal-Oriented" value={overallGoal} color={COLORS.goal} />
        <StatCard label="Clarity" value={overallClarity} color={COLORS.clarity} />
        <StatCard label="Differentiated" value={overallDiff} color={COLORS.diff} />
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Weekly Averages</p>
          <div className="flex gap-1">
            {(["line", "bar"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setChartType(t)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  chartType === t
                    ? "bg-primary text-primary-foreground"
                    : "bg-white border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {t === "line" ? "Line" : "Bar"}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border p-3">
          <ResponsiveContainer width="100%" height={220}>
            {chartType === "line" ? (
              <LineChart data={weeklyData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="week" tick={{ fontSize: 10 }} />
                <YAxis domain={[1, 4]} tick={{ fontSize: 10 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="Goal-Oriented" stroke={COLORS.goal} strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Clarity" stroke={COLORS.clarity} strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Differentiated" stroke={COLORS.diff} strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            ) : (
              <BarChart data={weeklyData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="week" tick={{ fontSize: 10 }} />
                <YAxis domain={[1, 4]} tick={{ fontSize: 10 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="Goal-Oriented" fill={COLORS.goal} radius={[3,3,0,0]} />
                <Bar dataKey="Clarity" fill={COLORS.clarity} radius={[3,3,0,0]} />
                <Bar dataKey="Differentiated" fill={COLORS.diff} radius={[3,3,0,0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
