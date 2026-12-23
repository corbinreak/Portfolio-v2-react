import React from "react";

export function Hero() {
  return (
    <>
      <section
        id="hero"
        className="w-full py-16 flex flex-col justify-center items-center hero-led bg-led-glow md:py-24 md:min-h-[662px]"
      >
        <div className="mx-auto w-full max-w-container px-5 md:px-10">
          <div id="status-pill">
            <svg>
              <p></p>
            </svg>
          </div>
          <div id="hero-statement">{/* text-display + text-body-large */}</div>
          <div className="mt-6 flex flex-wrap gap-3">{/* CTAs */}</div>
          <div className="mt-8 flex flex-wrap gap-6">{/* Social links */}</div>
        </div>
      </section>
    </>
  );
}
