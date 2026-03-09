import * as React from "react";
import { cn } from "../index";

type Edition = "herbal" | "cosmetology" | "vitality";

interface DisclaimerBannerProps {
  edition: Edition;
  className?: string;
}

const editionDisclaimers: Record<Edition, string> = {
  herbal:
    "This content is for educational purposes only and is not a substitute for professional medical advice. Always consult a qualified healthcare provider before using herbal remedies.",
  cosmetology:
    "For educational purposes only. Always patch test new ingredients. This platform does not replace professional dermatological advice.",
  vitality:
    "Educational resource — not medical advice. Consult healthcare providers before fasting, changing health protocols, or making dietary changes. Fasting can be dangerous for certain populations.",
};

export function DisclaimerBanner({ edition, className }: DisclaimerBannerProps) {
  return (
    <div
      className={cn(
        "border-t bg-muted/40 px-6 py-4 text-center text-xs text-muted-foreground leading-relaxed",
        className
      )}
      role="contentinfo"
      aria-label="Disclaimer"
    >
      <p className="max-w-3xl mx-auto">
        ⚠️ {editionDisclaimers[edition]}
      </p>
    </div>
  );
}
