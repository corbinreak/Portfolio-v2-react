import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/globals.css";
import { SiteHeader } from "./components/layout/SiteHeader";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { CaseStudy } from "./pages/CaseStudy";
import { NotFound } from "./pages/NotFound";
import { Button } from "./components/ui/Button";
import { TextLink } from "./components/ui/TextLink";
import { ProjectCard } from "./components/home/ProjectCard";
import React from "react";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <main id="main" className="min-h-screen bg-bg text-fg p-4">
        <SiteHeader />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/case-study" element={<CaseStudy />} />
          <Route
            path="/styleGuide"
            element={
              <main
                id="main"
                className="mx-auto max-w-container space-y-12 px-5 py-16 md:px-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <Button href="/projects" onClick={() => {}}>
                    View Projects
                  </Button>
                  <TextLink href="#styleGuide" className="text-body text-muted">
                    View Style Guide
                  </TextLink>

                  <div className="max-w-sm">
                    <ProjectCard
                      project={{
                        image: "Place Holder",
                        imageAlt: "Place Holder Preview",
                        kicker: "Demo",
                        title: "Vin-Sight",
                        caseHref: "/projects/vin-sight",
                        summary:
                          "Hover or tab onto this card to verify the LED border and glow.",
                      }}
                    />
                  </div>
                </div>
              </main>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  </StrictMode>
);
