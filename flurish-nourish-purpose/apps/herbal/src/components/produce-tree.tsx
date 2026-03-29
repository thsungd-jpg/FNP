"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LeafShape, type LeafVariant, type LeafSize } from "@fnp/ui";
import { motionTokens } from "@fnp/design-tokens";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface ProduceTreeProps {
  activeGroup: string | null;
  onGroupChange: (group: string | null) => void;
  groups: string[];
  formatLabel: (value: string) => string;
}

interface LeafConfig {
  dx: number;
  dy: number;
  rot: number;
  variant: LeafVariant;
  size: LeafSize;
}

// ---------------------------------------------------------------------------
// Cluster positions — semantic mapping of produce groups onto the tree canopy
// ---------------------------------------------------------------------------
const CLUSTER_MAP: Record<string, { x: number; y: number; zone: number }> = {
  // Top canopy — leafy, grows tall
  leafy_green:     { x: 450, y: 85,  zone: 0 },
  herb:            { x: 370, y: 110, zone: 1 },
  sprout:          { x: 530, y: 110, zone: 2 },
  brassica:        { x: 450, y: 150, zone: 3 },

  // Upper left branch — tree fruits
  fruit:           { x: 250, y: 170, zone: 0 },
  tropical_fruit:  { x: 170, y: 148, zone: 4 },
  temperate_fruit: { x: 310, y: 200, zone: 1 },

  // Upper right branch — stone / vine / citrus
  stone_fruit:     { x: 650, y: 170, zone: 2 },
  vine_fruit:      { x: 730, y: 148, zone: 3 },
  citrus:          { x: 590, y: 200, zone: 4 },

  // Mid left branch — berries, melons, gourds
  berry:           { x: 155, y: 245, zone: 0 },
  melon:           { x: 205, y: 285, zone: 1 },
  gourd:           { x: 130, y: 315, zone: 2 },

  // Mid right branch — flowering / nightshade / stalk
  flower_vegetable:{ x: 745, y: 245, zone: 3 },
  nightshade:      { x: 770, y: 285, zone: 4 },
  stalk:           { x: 695, y: 315, zone: 0 },

  // Lower left — ground crops
  legume:          { x: 220, y: 370, zone: 1 },
  allium:          { x: 300, y: 395, zone: 2 },

  // Lower right — underground
  root:            { x: 680, y: 370, zone: 3 },
  mushroom:        { x: 600, y: 400, zone: 4 },

  // Ground level
  sea_vegetable:   { x: 180, y: 440, zone: 0 },
  aquatic:         { x: 720, y: 440, zone: 1 },
  cactus:          { x: 340, y: 472, zone: 2 },
  miscellaneous:   { x: 560, y: 472, zone: 3 },
};

// ---------------------------------------------------------------------------
// Branch paths — organic bezier curves forming the tree skeleton
// ---------------------------------------------------------------------------
const BRANCHES: { d: string; w: number }[] = [
  // Trunk
  { d: "M 450 560 C 452 510 447 450 449 400 C 450 360 448 310 450 260", w: 14 },
  // Top extension
  { d: "M 450 260 C 449 220 451 170 450 115", w: 7 },

  // Upper-left main
  { d: "M 450 270 C 410 250 360 215 290 180", w: 8 },
  // Far upper-left
  { d: "M 320 195 C 280 178 230 158 175 148", w: 5 },

  // Upper-right main
  { d: "M 450 270 C 490 250 540 215 610 180", w: 8 },
  // Far upper-right
  { d: "M 580 195 C 620 178 670 158 725 148", w: 5 },

  // Mid-left
  { d: "M 447 335 C 385 310 290 275 175 248", w: 7 },
  // Mid-left sub
  { d: "M 230 265 C 200 282 170 302 135 318", w: 4 },

  // Mid-right
  { d: "M 453 335 C 515 310 610 275 725 248", w: 7 },
  // Mid-right sub
  { d: "M 670 265 C 700 278 742 290 772 288", w: 4 },

  // Lower-left
  { d: "M 444 398 C 390 388 320 378 225 370", w: 6 },
  // Lower-left sub
  { d: "M 270 376 C 245 395 215 420 182 438", w: 3 },

  // Lower-right
  { d: "M 456 398 C 510 388 580 378 675 370", w: 6 },
  // Lower-right sub
  { d: "M 630 378 C 660 395 690 420 718 438", w: 3 },

  // Ground-left
  { d: "M 447 462 C 418 464 385 470 342 474", w: 4 },
  // Ground-right
  { d: "M 453 462 C 482 464 515 470 558 474", w: 4 },
];

// ---------------------------------------------------------------------------
// Leaf cluster layouts — 8 deterministic arrangements for visual variety
// ---------------------------------------------------------------------------
const LAYOUTS: LeafConfig[][] = [
  // A — upward fan
  [
    { dx: 0, dy: -14, rot: 0, variant: "ovate", size: "lg" },
    { dx: -11, dy: -7, rot: -30, variant: "narrow", size: "md" },
    { dx: 11, dy: -7, rot: 30, variant: "narrow", size: "md" },
    { dx: -6, dy: 1, rot: -15, variant: "serrated", size: "sm" },
    { dx: 6, dy: 1, rot: 15, variant: "serrated", size: "sm" },
  ],
  // B — radiant spread
  [
    { dx: 0, dy: -12, rot: 0, variant: "narrow", size: "lg" },
    { dx: -13, dy: -4, rot: -40, variant: "ovate", size: "md" },
    { dx: 13, dy: -4, rot: 40, variant: "ovate", size: "md" },
    { dx: -5, dy: 5, rot: -20, variant: "narrow", size: "sm" },
  ],
  // C — tight bunch
  [
    { dx: -5, dy: -10, rot: -10, variant: "ovate", size: "md" },
    { dx: 5, dy: -10, rot: 10, variant: "ovate", size: "md" },
    { dx: 0, dy: -3, rot: 0, variant: "serrated", size: "lg" },
    { dx: -9, dy: 0, rot: -35, variant: "narrow", size: "sm" },
    { dx: 9, dy: 0, rot: 35, variant: "narrow", size: "sm" },
  ],
  // D — cascade left
  [
    { dx: -3, dy: -13, rot: -5, variant: "narrow", size: "lg" },
    { dx: -12, dy: -5, rot: -35, variant: "ovate", size: "md" },
    { dx: 7, dy: -8, rot: 20, variant: "serrated", size: "md" },
    { dx: -7, dy: 3, rot: -25, variant: "narrow", size: "sm" },
  ],
  // E — cascade right
  [
    { dx: 3, dy: -13, rot: 5, variant: "narrow", size: "lg" },
    { dx: 12, dy: -5, rot: 35, variant: "ovate", size: "md" },
    { dx: -7, dy: -8, rot: -20, variant: "serrated", size: "md" },
    { dx: 7, dy: 3, rot: 25, variant: "narrow", size: "sm" },
  ],
  // F — wide spread
  [
    { dx: -14, dy: -8, rot: -45, variant: "ovate", size: "md" },
    { dx: 0, dy: -14, rot: 0, variant: "narrow", size: "lg" },
    { dx: 14, dy: -8, rot: 45, variant: "ovate", size: "md" },
    { dx: -8, dy: 3, rot: -20, variant: "serrated", size: "sm" },
    { dx: 8, dy: 3, rot: 20, variant: "serrated", size: "sm" },
  ],
  // G — drooping
  [
    { dx: -6, dy: -12, rot: -15, variant: "narrow", size: "md" },
    { dx: 6, dy: -12, rot: 15, variant: "narrow", size: "md" },
    { dx: 0, dy: -5, rot: 0, variant: "ovate", size: "lg" },
    { dx: -11, dy: 2, rot: -40, variant: "serrated", size: "md" },
    { dx: 11, dy: 2, rot: 40, variant: "serrated", size: "md" },
  ],
  // H — asymmetric
  [
    { dx: -2, dy: -14, rot: -8, variant: "ovate", size: "lg" },
    { dx: 10, dy: -9, rot: 25, variant: "narrow", size: "md" },
    { dx: -10, dy: -4, rot: -30, variant: "serrated", size: "md" },
    { dx: 5, dy: 3, rot: 10, variant: "narrow", size: "sm" },
  ],
];

// ---------------------------------------------------------------------------
// Palette
// ---------------------------------------------------------------------------
const LEAF_FILLS = ["#86EFAC", "#4ADE80", "#3BA776", "#2D6A4F", "#245740"];
const LEAF_STROKES = ["#4ADE80", "#3BA776", "#2D6A4F", "#245740", "#1B4332"];
const ACTIVE_FILL = "#2D6A4F";
const ACTIVE_STROKE = "#143326";
const BRANCH_COLOR = "#6B4226";

const springTransition = motionTokens.ease.spring;

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export function ProduceTree({
  activeGroup,
  onGroupChange,
  groups,
  formatLabel,
}: ProduceTreeProps) {
  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null);

  return (
    <div>
      {/* ── Desktop: interactive SVG tree ── */}
      <div className="hidden md:block" aria-label="Produce group filter tree">
        <svg
          viewBox="0 0 900 580"
          className="w-full"
          style={{ maxHeight: 500 }}
          role="group"
          aria-label="Interactive produce tree diagram"
        >
          {/* Branches */}
          {BRANCHES.map((branch, i) => (
            <motion.path
              key={i}
              d={branch.d}
              stroke={BRANCH_COLOR}
              strokeWidth={branch.w}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                pathLength: {
                  duration: motionTokens.duration.reveal,
                  delay: i * 0.04,
                  ease: "easeOut",
                },
                opacity: { duration: 0.3, delay: i * 0.04 },
              }}
            />
          ))}

          {/* Leaf clusters */}
          {groups.map((group, groupIdx) => {
            const pos = CLUSTER_MAP[group];
            if (!pos) return null;

            const isActive = activeGroup === group;
            const isFaded = activeGroup !== null && !isActive;
            const isHovered = hoveredGroup === group;
            const layout = LAYOUTS[groupIdx % LAYOUTS.length];
            const fill = isActive ? ACTIVE_FILL : LEAF_FILLS[pos.zone];
            const stroke = isActive ? ACTIVE_STROKE : LEAF_STROKES[pos.zone];
            const clusterDelay = 0.6 + groupIdx * 0.03;

            return (
              <motion.g
                key={group}
                style={{ cursor: "pointer", outline: "none" }}
                role="button"
                tabIndex={0}
                aria-label={formatLabel(group)}
                aria-pressed={isActive}
                onClick={() => onGroupChange(isActive ? null : group)}
                onMouseEnter={() => setHoveredGroup(group)}
                onMouseLeave={() => setHoveredGroup(null)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onGroupChange(isActive ? null : group);
                  }
                }}
                initial={{ opacity: 0, scale: 0.3 }}
                animate={{
                  opacity: isFaded ? 0.25 : 1,
                  scale: isHovered && !isFaded ? 1.1 : 1,
                  x: pos.x,
                  y: pos.y,
                }}
                transition={{
                  scale: springTransition,
                  opacity: { duration: motionTokens.duration.normal },
                  x: { duration: 0 },
                  y: { duration: 0 },
                }}
                whileFocus={{ scale: 1.12 }}
              >
                {/* Leaves */}
                {layout.map((leaf, j) => (
                  <motion.g
                    key={j}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: clusterDelay + j * 0.05,
                      ...(springTransition as Record<string, unknown>),
                    }}
                  >
                    <LeafShape
                      variant={leaf.variant}
                      size={leaf.size}
                      x={leaf.dx}
                      y={leaf.dy}
                      rotation={leaf.rot}
                      fill={fill}
                      stroke={stroke}
                    />
                  </motion.g>
                ))}

                {/* Label (visible on hover / active) */}
                <motion.text
                  y={22}
                  textAnchor="middle"
                  style={{ fontSize: 10, fontWeight: 600, pointerEvents: "none" }}
                  className="fill-foreground"
                  animate={{ opacity: isHovered || isActive ? 1 : 0 }}
                  transition={{ duration: motionTokens.duration.fast }}
                >
                  {formatLabel(group)}
                </motion.text>
              </motion.g>
            );
          })}
        </svg>
      </div>

      {/* ── Mobile: compact pill buttons ── */}
      <div className="md:hidden">
        <div className="flex flex-wrap gap-2 justify-center">
          {groups.map((group) => {
            const isActive = activeGroup === group;
            return (
              <button
                key={group}
                onClick={() => onGroupChange(isActive ? null : group)}
                aria-pressed={isActive}
                className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
                  isActive
                    ? "bg-herbal-500 text-white border-herbal-600"
                    : "bg-herbal-50 text-herbal-700 border-herbal-200 hover:bg-herbal-100 dark:bg-herbal-900/20 dark:text-herbal-300 dark:border-herbal-800 dark:hover:bg-herbal-900/40"
                }`}
              >
                {formatLabel(group)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clear filter */}
      {activeGroup && (
        <div className="text-center mt-3">
          <button
            onClick={() => onGroupChange(null)}
            className="text-xs text-muted-foreground hover:text-foreground underline transition-colors"
          >
            Clear filter
          </button>
        </div>
      )}
    </div>
  );
}
