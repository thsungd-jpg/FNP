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
} from "recharts";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@wi-if/ui";

type NutrientChartProps = {
  nutrients: Record<string, number | Record<string, number>>;
};

function formatLabel(value: string) {
  return value
    .replace(/([A-Z])/g, " $1")
    .replace(/_/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function NutrientChart({ nutrients }: NutrientChartProps) {
  const chartData = React.useMemo(() => {
    return Object.entries(nutrients)
      .filter(([, value]) => typeof value === "number")
      .map(([name, value]) => ({
        nutrient: formatLabel(name),
        value: Number(value),
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }, [nutrients]);

  if (chartData.length < 3) {
    return null;
  }

  return (
    <Tabs defaultValue="bar" className="w-full">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">Top nutrient concentrations from available profile data.</p>
        <TabsList>
          <TabsTrigger value="bar">Bar</TabsTrigger>
          <TabsTrigger value="radar">Radar</TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="bar" className="rounded-lg border bg-card p-4">
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 24 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="nutrient" angle={-25} textAnchor="end" interval={0} height={56} />
              <YAxis />
              <Tooltip formatter={(value: number) => value.toLocaleString()} />
              <Bar dataKey="value" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </TabsContent>

      <TabsContent value="radar" className="rounded-lg border bg-card p-4">
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData} outerRadius="70%">
              <PolarGrid />
              <PolarAngleAxis dataKey="nutrient" />
              <PolarRadiusAxis />
              <Radar dataKey="value" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.3} />
              <Tooltip formatter={(value: number) => value.toLocaleString()} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </TabsContent>
    </Tabs>
  );
}
