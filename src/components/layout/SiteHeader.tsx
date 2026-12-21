import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

export function SiteHeader() {
  const [activeTab, setActiveTab] = useState<
    "home" | "projects" | "about" | "about-me-life" | "contact"
  >("home");
  return (
    <header className="sticky top-0 z-40 h-16 items-center px-6 border-b border-line bg-bg/80 backdrop-blur flex justify-between">
      <div id="left-side">
        <Link
          id="logo"
          to="/"
          className="flex items-center gap-2 rounded-sm font-mono text-small font-semibold text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          <img
            src="/images/mosk_m_icon_lr.png"
            aria-hidden="true"
            alt=""
            className="h-7 w-7 shirnk-o"
          />
          <span>Corbin Reak</span>
        </Link>
      </div>
      <div id="right-side" className="justify-inbetween">
        <nav
          className="h-full text-muted flex justify-end"
          aria-label="Primary"
        >
          <ul className="inline-flex h-full items-center list-none gap-8">
            <li>
              <Link
                to="/case-study"
                aria-current={activeTab === "projects" ? "page" : undefined}
                onClick={() => setActiveTab("projects")}
                className="relative text-small text-muted transition-colors duration-fast hover:text-fg rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 aria-[current=page]:text-fg after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-red-500 after:opacity-0 aria-[current=page]:after:opacity-100"
              >
                Projects
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                aria-current={activeTab === "about" ? "page" : undefined}
                onClick={() => setActiveTab("about")}
                className="relative inline-flex h-full items-center text-small text-muted transition-colors duration-fast hover:text-fg rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 aria-[current=page]:text-fg after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-red-500 after:opacity-0 aria-[current=page]:after:opacity-100"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/about#life"
                aria-current={
                  activeTab === "about-me-life" ? "page" : undefined
                }
                onClick={() => setActiveTab("about-me-life")}
                className="relative inline-flex h-full items-center text-small text-muted transition-colors duration-fast hover:text-fg rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 aria-[current=page]:text-fg after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-red-500 after:opacity-0 aria-[current=page]:after:opacity-100"
              >
                About Me & My Life
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                aria-current={activeTab === "contact" ? "page" : undefined}
                onClick={() => setActiveTab("contact")}
                className="relative inline-flex h-full items-center text-small text-muted transition-colors duration-fast hover:text-fg rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 aria-[current=page]:text-fg after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-red-500 after:opacity-0 aria-[current=page]:after:opacity-100"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <a
          id="resume-ctv"
          className="inline-flex h-11 items-center justify-center rounded-md border border-line bg-surface px-5 text-small font-semibold text-fg hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 aria-[current=page]:scale-[0.98]"
        >
          Resume
        </a>
      </div>
    </header>
  );
}

export default SiteHeader;
