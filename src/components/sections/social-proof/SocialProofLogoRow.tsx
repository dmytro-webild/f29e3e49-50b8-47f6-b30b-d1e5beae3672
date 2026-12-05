import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import LogoGridSwap from "@/components/animation/LogoGridSwap";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type SocialProofLogoRowProps = {
  title?: string;
  names?: string[];
  className?: string;
};

const DEFAULT_NAMES = ["Northwind", "Lumen", "Kestrel", "Brightpath", "Orbital", "Halcyon", "Meridian", "Fieldstone", "Aurora", "Copperline", "Tidewater", "Granite"];

export default function SocialProofLogoRow({ title = "Trusted by teams at 2,000+ companies", names = DEFAULT_NAMES, className }: SocialProofLogoRowProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();

  return (
    <section aria-label={title || "Trusted by"} className={cn("py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        {title && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: base, ease }}
            className="text-balance text-center text-[length:var(--text-small)] text-muted-foreground"
          >
            {title}
          </motion.p>
        )}
        <div className="mt-6">
          <LogoGridSwap names={names} cellClassName="h-[clamp(4.5rem,8vw,6rem)] rounded-[var(--radius-card)]" />
        </div>
      </div>
    </section>
  );
}
