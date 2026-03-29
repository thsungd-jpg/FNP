import * as React from "react";

export type LeafVariant = "narrow" | "ovate" | "serrated";
export type LeafSize = "sm" | "md" | "lg";

export interface LeafShapeProps {
  variant?: LeafVariant;
  size?: LeafSize;
  fill?: string;
  stroke?: string;
  rotation?: number;
  x?: number;
  y?: number;
  opacity?: number;
  className?: string;
}

const LEAF_PATHS: Record<LeafVariant, string> = {
  narrow:
    "M 0 -14 C 3 -10 5 -3 4 3 C 3 8 1 12 0 14 C -1 12 -3 8 -4 3 C -5 -3 -3 -10 0 -14 Z",
  ovate:
    "M 0 -13 C 6 -9 10 -2 8 5 C 6 10 2 12 0 13 C -2 12 -6 10 -8 5 C -10 -2 -6 -9 0 -13 Z",
  serrated:
    "M 0 -13 C 2 -11 4 -9 5.5 -6 C 7 -4 6.5 -1 5 1 C 6.5 3 6 6 4 8 C 3 10 1 12 0 13 C -1 12 -3 10 -4 8 C -6 6 -6.5 3 -5 1 C -6.5 -1 -7 -4 -5.5 -6 C -4 -9 -2 -11 0 -13 Z",
};

const VEIN_PATHS: Record<LeafVariant, string> = {
  narrow: "M 0 -12 L 0 12",
  ovate: "M 0 -11 L 0 11",
  serrated: "M 0 -11 L 0 11",
};

const SIZE_SCALE: Record<LeafSize, number> = {
  sm: 0.55,
  md: 0.85,
  lg: 1.15,
};

export function LeafShape({
  variant = "ovate",
  size = "md",
  fill = "#4ADE80",
  stroke = "#2D6A4F",
  rotation = 0,
  x = 0,
  y = 0,
  opacity = 1,
  className,
}: LeafShapeProps) {
  const scale = SIZE_SCALE[size];

  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}
      opacity={opacity}
      className={className}
    >
      <path d={LEAF_PATHS[variant]} fill={fill} stroke={stroke} strokeWidth={0.8} />
      <path
        d={VEIN_PATHS[variant]}
        stroke={stroke}
        strokeWidth={0.4}
        strokeOpacity={0.5}
        fill="none"
      />
    </g>
  );
}
