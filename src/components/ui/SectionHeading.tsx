import { clsx } from "clsx";
import FadeUp from "../animations/FadeUp";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
  inverse?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
  inverse = false,
}: SectionHeadingProps) {
  return (
    <FadeUp className={clsx("mb-12 md:mb-16", align === "center" && "text-center", className)}>
      {eyebrow && (
        <span className="text-accent uppercase tracking-wider text-xs font-bold block mb-3">
          {eyebrow}
        </span>
      )}
      <h2
        className={clsx(
          "text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4",
          inverse ? "text-white" : "text-primary-text"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={clsx(
            "text-base md:text-lg max-w-2xl",
            align === "center" && "mx-auto",
            inverse ? "text-slate-300" : "text-secondary-text"
          )}
        >
          {description}
        </p>
      )}
    </FadeUp>
  );
}
