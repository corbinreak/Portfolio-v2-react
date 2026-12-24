import React from "react";
import { Hero } from "../components/home/Hero";
import { FeaturedProjects } from "../components/home/FeaturedProjects";

export function Home() {
  return (
    <>
      {/* 1: Hero Section */}
      <Hero />
      {/* 2: Featured Projects Section */}
      <FeaturedProjects />
      {/* 3: AboutBlurb Section */}
      {/* 4: Life Teaser Section */}
      {/* 5: Resume CTA Section */}
      {/* 6: Contact Section */}
    </>
  );
}

export default Home;
