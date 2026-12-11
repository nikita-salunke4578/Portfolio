import type { AnchorHTMLAttributes } from "react";

type Variant = "primary" | "secondary";

const styles: Record<Variant, string> = {
  primary: "bg-pine text-paper hover:bg-cobalt",
  secondary: "border border-pine/30 text-pine hover:border-pine",
};

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
}

export default function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  return (
    <a
      className={`inline-flex items-center rounded-full px-6 py-3 font-medium transition-colors ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
