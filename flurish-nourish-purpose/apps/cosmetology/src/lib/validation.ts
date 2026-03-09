import { z } from "zod";

/** POST /api/billing/checkout */
export const checkoutSchema = z.object({
  priceId: z.string().min(1, "priceId is required"),
});

/** POST /api/synthesize */
export const synthesizeSchema = z.object({
  ingredient_ids: z.array(z.string().min(1)).min(1).max(6, "Maximum 6 ingredients per synthesis"),
  edition: z.enum(["herbal", "cosmetology", "vitality"]),
  user_profile: z.object({
    chronotype: z.enum(["early_bird", "intermediate", "night_owl", "extreme_night_owl"]).optional(),
    fasting_protocol: z.object({
      fast_hours: z.number().optional(),
      eating_window_hours: z.number().optional(),
    }).optional(),
    health_goals: z.array(z.string()).optional(),
  }).optional(),
});

/** POST /api/community/submissions */
export const submissionSchema = z.object({
  submission_type: z.enum(["ingredient", "recipe", "article", "correction"]),
  edition: z.enum(["herbal", "cosmetology", "vitality"]),
  title: z.string().min(1).max(200),
  content: z.record(z.string(), z.unknown()),
  sources: z.array(z.object({
    title: z.string(),
    url: z.string().url().optional(),
    author: z.string().optional(),
    year: z.number().int().optional(),
  })).optional(),
});

/** PATCH /api/community/review */
export const reviewSchema = z.object({
  submissionId: z.string().uuid("submissionId must be a valid UUID"),
  status: z.enum(["approved", "rejected", "revision_requested"]),
  reviewerNotes: z.string().max(2000).optional(),
});

/** POST /api/keys */
export const createKeySchema = z.object({
  name: z.string().min(1).max(100).optional(),
  tier: z.enum(["developer", "researcher"]).optional(),
});

/** DELETE /api/keys */
export const revokeKeySchema = z.object({
  keyId: z.string().uuid("keyId must be a valid UUID"),
});
