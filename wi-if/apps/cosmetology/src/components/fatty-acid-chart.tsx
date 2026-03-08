"use client";

import * as React from "react";
import {
  ResponsiveContainer,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@wi-if/ui";

type FattyAcidChartProps = {
  fattyAcidProfile: Record<string, number>;
};

const COLORS = [
  "hsl(var(--primary))",
  "hsl(280, 60%, 55%)",
  "hsl(320, 50%, 60%)",
  "hsl(340, 55%, 55%)",
  "hsl(20, 70%, 55%)",
  "hsl(40, 80%, 50%)",
  "hsl(160, 50%, 45%)",
  "hsl(200, 60%, 50%)",
];

function formatLabel(value: string) {
  return value
    .replace(/([A-Z])/g, " $1")
    .replace(/_/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function FattyAcidChart({ fattyAcidProfile }: FattyAcidChartProps) {
  const chartData = React.useMemo(() => {
    return Object.entries(fattyAcidProfile)
      .filter(([, value]) => typeof value === "number" && value > 0)
      .map(([name, value]) => ({
        acid: formatLabel(name),
        value: Number(value),
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }, [fattyAcidProfile]);

  if (chartData.length < 2) {
    return null;
  }

  return (
    <Tabs defaultValue="bar" className="w-full">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Fatty acid composition (% by weight).
        </p>
        <TabsList>
          <TabsTrigger value="bar">Bar</TabsTrigger>
          <TabsTrigger value="radar">Radar</TabsTrigger>
          <TabsTrigger value="pie">Pie</TabsTrigger>
        </TabsList>
      </div>

      {/* Bar Chart */}
      <TabsContent value="bar" className="rounded-lg border bg-card p-4">
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 8, right: 8, left: 0, bottom: 24 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="acid"
                angle={-25}
                textAnchor="end"
                interval={0}
                height={56}
              />
              <YAxis unit="%" />
              <Tooltip
                formatter={(value: number) => `${value.toFixed(1)}%`}
              />
              <Bar
                dataKey="value"
                fill="hsl(var(--primary))"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </TabsContent>

      {/* Radar Chart */}
      <TabsContent value="radar" className="rounded-lg border bg-card p-4">
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData} outerRadius="70%">
              <PolarGrid />
              <PolarAngleAxis dataKey="acid" />
              <PolarRadiusAxis />
              <Radar
                dataKey="value"
                stroke="hsl(var(--primary))"
                fill="hsl(var(--primary))"
                fillOpacity={0.3}
              />
              <Tooltip
                formatter={(value: number) => `${value.toFixed(1)}%`}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </TabsContent>

      {/* Pie Chart */}
      <TabsContent value="pie" className="rounded-lg border bg-card p-4">
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="acid"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label={({ acid, value }) => `${acid} ${value.toFixed(0)}%`}
                labelLine={false}
              >
                {chartData.map((_entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Legend />
              <Tooltip
                formatter={(value: number) => `${value.toFixed(1)}%`}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </TabsContent>
    </Tabs>
  );
}
