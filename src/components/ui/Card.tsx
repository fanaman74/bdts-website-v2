import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CardProps {
  className?: string;
  children: ReactNode;
  hover?: boolean;
}

export function Card({ className, children, hover = false }: CardProps) {
  return (
    <div className={cn(
      "bg-white rounded-2xl border border-border p-8",
      hover && "transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
      className
    )}>
      {children}
    </div>
  );
}
