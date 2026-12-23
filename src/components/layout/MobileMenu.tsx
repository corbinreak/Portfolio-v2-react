import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const LINKS = [
  { label: "Projects", href: "/case-study" },
  { label: "About", href: "/about" },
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
        onClick={() => setOpen((prev) => !prev)}
        className="grid h-11 w-11 place-items-center rounded-md text-fg"
      >
        {open ? (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        )}
      </button>
      {createPortal(
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className={`fixed inset-0 top-16 z-40 bg-black/50 transition-opacity duration-base motion-reduce:transition-none md:hidden ${
              open ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />
          <div
            id="mobile-menu"
            aria-hidden={!open}
            className={`fixed inset-x-0 top-16 z-50 origin-top border-b border-line bg-surface p-4 shadow-pop transition duration-base ease-out motion-reduce:transition-none md:hidden ${
              open
                ? "translate-y-0 scale-100 opacity-100"
                : "pointer-events-none -translate-y-2 scale-[0.95] opacity-0"
            }`}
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
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-primary flex h-11 items-center justify-center rounded-md bg-accent text-small font-semibold text-accent-fg"
            >
              Download Resume
            </a>
          </div>
        </>,
        document.body,
      )}
    </div>
  );
}
