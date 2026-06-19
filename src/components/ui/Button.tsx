import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "arrow";
  size?: "sm" | "md" | "lg";
  href?: string;
}

export function Button({ variant = "primary", size = "md", href, className, children, ...props }: ButtonProps) {
  const base = "inline-flex items-center justify-center font-semibold tracking-wide transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold";
  const variants = {
    primary: "bg-amber-400 text-navy-dark hover:bg-amber-500 rounded-full shadow-sm",
    secondary: "bg-navy text-white hover:bg-navy-light rounded-full shadow-sm",
    outline: "border border-navy/30 text-navy hover:border-navy hover:bg-navy hover:text-white rounded-full",
    ghost: "text-navy hover:text-gold hover:bg-gold-pale rounded-md",
    arrow: "text-navy-dark hover:text-gold gap-1.5",
  };
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const classes = cn(
    base,
    variants[variant],
    variant !== "arrow" && sizes[size],
    variant === "arrow" && "text-sm",
    className
  );

  if (href) {
    return <a href={href} className={classes}>{children}</a>;
  }
  return <button className={classes} {...props}>{children}</button>;
}
