import { ReactNode } from "react";
import { clsx } from "clsx";

interface BadgeProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "accent" | "outline";
  className?: string;
}

export default function Badge({
  children,
  variant = "primary",
  className = "",
}: BadgeProps) {
  const styles = {
    primary: "bg-primary/10 text-primary border-transparent",
    secondary: "bg-secondary/10 text-secondary border-transparent",
    accent: "bg-accent/10 text-accent border-transparent",
    outline: "border-border-custom text-secondary-text bg-transparent border",
  };

  return (
    <span
      className={clsx(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider border",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
