"use client";

import { useReportWebVitals } from "next/web-vitals";
import { reportWebVital } from "@fnp/analytics";

export function WebVitals() {
  useReportWebVitals(reportWebVital);
  return null;
}
