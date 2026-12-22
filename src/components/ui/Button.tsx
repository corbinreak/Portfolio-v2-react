import React from "react";

type Variant = "primary" | "secondary";
type Size = "md" | "sm";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-md text-small font-semibold transition duration-fast ease-standard active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

const VARIANTS: Record<Variant, string> = {
  primary: "btn-primary bg-accent text-accent-fg hover:bg-accent-hover",
  secondary:
    "border border-line bg-surface text-fg hover:bg-surface-2 hover:border-brand/60",
};

const SIZES: Record<Size, string> = {
  md: "h-11 px-5",
  sm: "h-9 px-5",
};

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  size?: Size;
  className?: string;
}) {
  const classes = `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

export default Button;
