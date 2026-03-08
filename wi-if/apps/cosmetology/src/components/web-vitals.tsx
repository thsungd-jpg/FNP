"use client";

import { useReportWebVitals } from "next/web-vitals";
import { reportWebVital } from "@wi-if/analytics";

export function WebVitals() {
  useReportWebVitals(reportWebVital);
  return null;
}
