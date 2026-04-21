import { ReactNode } from "react";

import { cn } from "@/lib/utils";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
};

export function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/12 bg-white/8 p-5 shadow-[var(--shadow-glass)] backdrop-blur-xl",
        "supports-[backdrop-filter]:bg-white/8",
        className,
      )}
    >
      {children}
    </div>
  );
}
