import React from "react";

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-line bg-bg">
      <div className="mx-auto flex min-h-32 w-full max-w-container flex-col justify-between gap-6 px-5 py-8 md:flex-row md:items-center md:px-10 md:py-0">
        {/* Brand & copyright */}
        <div id="left-side" className="flex flex-col gap-1.5">
          <div className="inline-flex items-center gap-2 font-mono text-small text-fg">
            <span
              aria-hidden="true"
              className="grid h-6 w-6 place-items-center rounded-sm text-[12px] font-bold text-accent-fg"
              style={{ backgroundImage: "var(--led)" }}
            >
              M
            </span>
            <span>Corbin Reak</span>
            <span className="font-normal text-subtle">· aka Mosk</span>
          </div>
          <p className="text-small font-normal text-subtle">
            © 2026 Corbin Reak • Built with React and Tailwind CSS
          </p>
        </div>

        {/* Links */}
        <nav id="right-side" aria-label="Footer">
          <ul className="flex list-none flex-wrap items-center gap-x-6 gap-y-3">
            <li>
              <a
                href="https://github.com/CorbinReak"
                target="_blank"
                rel="noopener noreferrer"
                className="link-led text-small text-muted transition-colors duration-fast hover:text-fg"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/corbin-reak-900390214"
                target="_blank"
                rel="noopener noreferrer"
                className="link-led text-small text-muted transition-colors duration-fast hover:text-fg"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://app.joinhandshake.com/profiles/74pfkv"
                target="_blank"
                rel="noopener noreferrer"
                className="link-led text-small text-muted transition-colors duration-fast hover:text-fg"
              >
                Handshake
              </a>
            </li>
            <li>
              <a
                href="mailto:corbinreak@gmail.com"
                className="link-led text-small text-muted transition-colors duration-fast hover:text-fg"
              >
                Email
              </a>
            </li>
            <li>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="link-led text-small text-muted transition-colors duration-fast hover:text-fg"
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
