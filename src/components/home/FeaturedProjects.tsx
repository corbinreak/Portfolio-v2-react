import React from "react";
import { ProjectCard } from "./ProjectCard";

export function FeaturedProjects() {
  return (
    <>
      <section id="projects" className="py-16 md:py-24">
        <div className="mx-auto max-w-container px-5 md:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-eyebrow uppercase text-accent">
                01 - Selected Work
              </p>
              <h2 className="text-h2 text-fg">Featured Projects</h2>
            </div>
            <a
              href="https://github.com/CorbinReak"
              className="link-led text-small text-accent transition-colors duration-fast hover:text-fg"
            >
              All Projects on GitHub →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
