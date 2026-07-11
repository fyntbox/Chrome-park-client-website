import { HTMLAttributes, ReactNode } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: "default" | "muted" | "accent";
  hoverable?: boolean;
  className?: string;
}

export default function Card({
  children,
  variant = "default",
  hoverable = true,
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      className={twMerge(
        clsx(
          "rounded-md border p-6 transition-all duration-300",
          variant === "default" && "bg-white border-border-custom",
          variant === "muted" && "bg-light-bg border-border-custom",
          variant === "accent" && "bg-white border-accent/20 hover:border-accent/50  shadow-accent/5",
          hoverable && "hover:shadow-md hover:border-primary/20 hover:-translate-y-1",
          className
        )
      )}
      {...props}
    >
      {children}
    </div>
  );
}
