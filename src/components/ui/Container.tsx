import { ReactNode } from "react";
import { clsx } from "clsx";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  clean?: boolean;
}

export default function Container({
  children,
  className = "",
  clean = false,
}: ContainerProps) {
  return (
    <div
      className={clsx(
        !clean && "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",
        className
      )}
    >
      {children}
    </div>
  );
}
