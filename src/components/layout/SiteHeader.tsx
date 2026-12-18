import React from "react";
import { Link } from "react-router-dom";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 h-15 border-b border-line bg-bg/80 backdrop-blur">
      <div id="logo">
        {/* Logo PlaceHolder IMG */}
        <Link to="/">corbinreak.dev</Link>
      </div>
      <nav className="w-369px h-20 text-muted flex justify-flex-end gap-8">
        <li className="text-small list-none">
          <Link to="/case-study">Projects</Link>
        </li>
        <li className="text-small list-none">
          <Link to="/about">About</Link>
        </li>
      </nav>
      <button>Resume</button>
    </header>
  );
}

export default SiteHeader;
