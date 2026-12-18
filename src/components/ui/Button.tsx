import React from "react";

export function Button({
  children,
  href,
  onClick,
}: {
  children: React.ReactNode;
  href?: string;
  onClick: () => void;
}) {
  const classes =
    "btn-primary inline-flex h-11 items-center gap-2 rounded-md bg-accent px-5 text-small font-semibold text-accent-fg transition duration-fast ease-standard hover:bg-accent-hover active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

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
