import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../ui/Button";
import { MobileMenu } from "./MobileMenu";

export function SiteHeader() {
  const [activeTab, setActiveTab] = useState<
    "home" | "projects" | "about" | "about-me-life" | "contact"
  >("home");
  return (
    <header className="sticky top-0 z-40 h-16 items-center px-6 border-b border-line bg-bg/80 backdrop-blur flex justify-between ">
      <div id="left-side">
        <Link
          to="/"
          onClick={() => setActiveTab("home")}
          className="inline-flex items-center gap-2.5 font-mono text-small font-semibold text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm"
        >
          <span
            aria-hidden="true"
            className="grid h-7 w-7 place-items-center rounded-md text-[14px] font-bold text-accent-fg"
            style={{ backgroundImage: "var(--led)" }}
          >
            M
          </span>
          <span>Corbin Reak</span>
        </Link>
      </div>
      <div id="right-side" className="flex h-full items-center gap-8">
        <MobileMenu />
        <nav
          className="hidden h-full text-muted items-center md:flex"
          aria-label="Primary"
        >
          <ul className="inline-flex h-full items-center list-none gap-8">
            <li className="h-full">
              <Link
                to="/case-study"
                aria-current={activeTab === "projects" ? "page" : undefined}
                onClick={() => setActiveTab("projects")}
                className="inline-flex h-full items-center relative text-small text-muted transition-colors duration-fast hover:text-fg rounded-sm focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 aria-[current=page]:text-fg after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-red-500 after:opacity-0 aria-[current=page]:after:opacity-100"
              >
                Projects
              </Link>
            </li>
            <li className="h-full">
              <Link
                to="/about"
                aria-current={activeTab === "about" ? "page" : undefined}
                onClick={() => setActiveTab("about")}
                className="relative inline-flex h-full items-center text-small text-muted transition-colors duration-fast hover:text-fg rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 aria-[current=page]:text-fg after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-red-500 after:opacity-0 aria-[current=page]:after:opacity-100"
              >
                About
              </Link>
            </li>
            <li className="h-full">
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
            <li className="h-full">
              <Link
                to="/#contact"
                aria-current={activeTab === "contact" ? "page" : undefined}
                onClick={() => setActiveTab("contact")}
                className="relative inline-flex h-full items-center text-small text-muted transition-colors duration-fast hover:text-fg rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 aria-[current=page]:text-fg after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-red-500 after:opacity-0 aria-[current=page]:after:opacity-100"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <div className="hidden md:block">
          <Button variant="secondary" size="sm" href="/resume.pdf">
            Resume
          </Button>
        </div>
      </div>
    </header>
  );
}
