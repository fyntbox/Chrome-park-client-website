import { ButtonHTMLAttributes, ReactNode, forwardRef } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "link";
  size?: "sm" | "md" | "lg";
  href?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  className?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  sweep?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      href,
      className = "",
      icon,
      iconPosition = "right",
      sweep = false,
      download,
      target,
      rel,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium rounded-md transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-accent disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group";

    const variants = {
      primary:
        "bg-primary text-white hover:bg-[#062438]  hover:shadow-primary/10 border border-transparent",
      secondary:
        "bg-accent text-white hover:bg-[#188562]  hover:shadow-accent/10 border border-transparent",
      outline:
        "border border-border-custom bg-transparent text-primary-text hover:bg-light-bg hover:border-primary/20",
      ghost: "bg-transparent text-primary-text hover:bg-light-bg",
      link: "bg-transparent text-primary hover:underline p-0 rounded-none focus:ring-0",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-5 py-2.5 text-base",
      lg: "px-7 py-3.5 text-lg",
    };

    const content = (
      <>
        {sweep && (variant === "primary" || variant === "secondary") && (
          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-sweep" />
        )}
        {icon && iconPosition === "left" && (
          <span className="mr-2 transition-transform duration-300 group-hover:-translate-x-0.5 inline-flex items-center">
            {icon}
          </span>
        )}
        <span className="relative z-10">{children}</span>
        {icon && iconPosition === "right" && (
          <span className="ml-2 transition-transform duration-300 group-hover:translate-x-0.5 inline-flex items-center">
            {icon}
          </span>
        )}
      </>
    );

    if (href) {
      if (
        download ||
        target === "_blank" ||
        href.startsWith("http") ||
        /\.(jpg|jpeg|png|gif|pdf|svg)$/i.test(href)
      ) {
        return (
          <a
            href={href}
            download={download}
            target={target}
            rel={rel || (target === "_blank" ? "noopener noreferrer" : undefined)}
            className={twMerge(
              clsx(baseStyles, variants[variant], sizes[size], className)
            )}
          >
            {content}
          </a>
        );
      }
      return (
        <Link
          href={href}
          target={target}
          rel={rel}
          className={twMerge(
            clsx(baseStyles, variants[variant], sizes[size], className)
          )}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        className={twMerge(
          clsx(baseStyles, variants[variant], sizes[size], className)
        )}
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
