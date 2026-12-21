import React from "react";
import { useEffect, useRef, useState } from "react";

const LINKS = [
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "About me & My Life", href: "/about#life" },
  { label: "Contact", href: "/#contact" },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close Menu" : "Open Menu"}
        onClick={() => setOpen(!open)}
        className="grid h-11 w-11 place-items-center rounded-md text-fg"
      >
        {/* Hamburger Icon */}
      </button>
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={
          "fixed inset-0 top-16 origin-top border-b border-line bg-surface p-4 shadow-pop transition duration-base ease-out motion-reduce:transision-none" +
          (open
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-2 scale-[0.95] opacity-0")
        }
      >
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="block rounded-md px-3 py-3 text-body font-medium text-fg hover:bg-surface-2"
          >
            {l.label}
          </a>
        ))}
        <div className="my-2 h-px bg-line" />
        <a
          href="/resume.pdf"
          className="btn-primary flex h-11 items-center justify-center rounded-md bg-accent text-small font-semibold text-accent-fg"
        >
          Download Resume
        </a>
      </div>
    </div>
  );
}
