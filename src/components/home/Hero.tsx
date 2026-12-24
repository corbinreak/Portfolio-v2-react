import React from "react";
import { Button } from "../ui/Button";

export function Hero() {
  return (
    <>
      <section
        id="hero"
        className="w-full py-16 flex flex-col justify-center items-center hero-led bg-led-glow md:py-24 md:min-h-[662px]"
      >
        <div className="mx-auto w-full max-w-container px-5 md:px-10">
          <div
            id="status-pill"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5"
          >
            <span
              className="h-2 w-2 items-center rounded-full bg-success"
              aria-hidden="true"
            />
            <p className="font-mono text-eyebrow uppercase text-muted">
              Open to junior software engineer roles & internships!
            </p>
          </div>
          <div id="hero-statement" className="mt-6 max-w-prose">
            <h1 className="text-display-sm text-fg md:text-display">
              I build practical web tools and automation tools to make life
              easier for anyone.
            </h1>
            <p className="mt-5 text-body-lg text-muted">
              I'm Corbin Reak, a computer science student at the University of
              Phoenix. I've been a Service Advisor for nearly 5 years at
              Christian Brothers Automotive in Loveland, CO. I work with
              JavaScript, TypeScript, React, and Tailwind CSS, and I've built
              proof-of-concept tools like VIN-SIGHT — a Chrome extension that
              turns a VIN into service specs in seconds.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="primary" size="md" href="/#projects">
              View Projects
            </Button>
            <Button variant="secondary" size="md" href="/#resume">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                Download Resume
              </a>
            </Button>
            <a
              className="link-led text-small text-accent inline-flex items-center justify-center transition-colors duration-fast hover:text-fg"
              href="/#about#life"
            >
              About Me & My Life
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-6">
            <a
              href="https://github.com/CorbinReak"
              target="_blank"
              rel="noreferrer"
              className="link-led inline-flex items-center justify-center gap-1.5 rounded-sm text-small font-semibold text-muted transition-colors duration-fast hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/YOUR-HANDLE"
              target="_blank"
              rel="noreferrer"
              className="link-led inline-flex items-center justify-center gap-1.5 rounded-sm text-small font-semibold text-muted transition-colors duration-fast hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.76C8 9.76 8.54 9.24 8.54 8.59C8.54 7.93 8 7.42 7.24 7.42C6.49 7.42 6 7.93 6 8.59C6 9.24 6.48 9.76 7.21 9.76H7.23ZM17.88 17.34V13.68C17.88 11.72 16.83 10.8 15.44 10.8C14.31 10.8 13.81 11.42 13.53 11.86V10.67H11.31C11.34 11.15 11.31 17.34 11.31 17.34H13.53V13.62C13.53 13.42 13.55 13.22 13.6 13.08C13.76 12.68 14.12 12.27 14.72 12.27C15.51 12.27 15.66 12.87 15.66 13.75V17.34H17.88Z" />
              </svg>
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:corbinreak@gmail.com"
              className="link-led inline-flex items-center justify-center gap-1.5 rounded-sm text-small font-semibold text-muted transition-colors duration-fast hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>Email</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
