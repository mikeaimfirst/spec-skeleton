import React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
}

/**
 * Button  -  primary and secondary variants.
 * Minimum 44px touch target enforced by min-h-11 (2.75rem = 44px).
 */
export function Button({
  variant = "primary",
  children,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center min-h-11 px-5 rounded-lg font-semibold text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none";

  const variants: Record<"primary" | "secondary", string> = {
    primary:
      "bg-orange-500 text-white hover:bg-orange-600 active:bg-orange-700 focus-visible:outline-orange-500",
    secondary:
      "bg-transparent text-orange-500 border border-orange-500 hover:bg-orange-50 active:bg-orange-100 focus-visible:outline-orange-500",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
