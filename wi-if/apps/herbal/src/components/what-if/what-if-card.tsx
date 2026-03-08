"use client";

import { motion } from "framer-motion";
import { Card, CardContent, Badge } from "@wi-if/ui";
import type { WhatIfArticle } from "@wi-if/types";

interface WhatIfCardProps {
  article: Omit<WhatIfArticle, "body" | "sources">;
  featured?: boolean;
}

export function WhatIfCard({ article, featured }: WhatIfCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <a href={`/what-if/${article.slug}`} className="block group">
        <Card
          className={`transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-border/60 ${
            featured ? "bg-primary/5 border-primary/20" : ""
          }`}
        >
          <CardContent className={`${featured ? "p-8" : "p-6"}`}>
            {/* Prompt highlight */}
            <p
              className={`font-heading italic text-muted-foreground ${
                featured ? "text-lg mb-3" : "text-sm mb-2"
              }`}
            >
              {article.prompt}
            </p>

            {/* Title */}
            <h3
              className={`font-heading font-semibold text-foreground group-hover:text-primary transition-colors ${
                featured ? "text-2xl mb-4" : "text-lg mb-3"
              }`}
            >
              {article.title}
            </h3>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {article.tags.slice(0, 4).map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="text-xs capitalize"
                >
                  {tag.replace(/-/g, " ")}
                </Badge>
              ))}
            </div>

            {/* Read more indicator */}
            <p className="mt-4 text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
              Read exploration →
            </p>
          </CardContent>
        </Card>
      </a>
    </motion.div>
  );
}
