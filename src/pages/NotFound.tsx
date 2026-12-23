import React from "react";

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-bg text-fg p-4">
      <h1 className="text-display text-led p-8">404 Not Found</h1>
      <p className="text-body text-muted mt-8">
        The page you are looking for does not exist.
      </p>
    </div>
  );
}
