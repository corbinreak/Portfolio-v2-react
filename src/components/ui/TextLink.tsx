import type { ReactNode } from "react";

export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`link-led text-small font-semibold text-muted transition-colors duration-fast hover:text-fg ${className}`}
    >
      {children}
    </a>
  );
}
