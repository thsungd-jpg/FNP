import * as React from "react";

export interface BranchPathProps extends React.SVGProps<SVGPathElement> {
  d: string;
  strokeWidth?: number;
  stroke?: string;
}

export const BranchPath = React.forwardRef<SVGPathElement, BranchPathProps>(
  ({ d, strokeWidth = 6, stroke = "#5C4033", ...props }, ref) => (
    <path
      ref={ref}
      d={d}
      stroke={stroke}
      strokeWidth={strokeWidth}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    />
  ),
);

BranchPath.displayName = "BranchPath";
