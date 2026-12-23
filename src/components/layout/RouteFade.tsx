import React from "react";
import { useLocation } from "react-router-dom";

export function RouteFade({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="motion-safe:animate-route-in">
      {children}
    </div>
  );
}
