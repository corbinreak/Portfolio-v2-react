import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/globals.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <main id="main" className="min-h-screen bg-bg text-fg p-4">
        <Routes>
          <Route
            path="/"
            element={
              <h1 className="text-display text-led">
                Mosk Theme is now live!!
              </h1>
            }
          />
          <Route
            path="*"
            element={<h1 className="text-display text-led">404 Not Found</h1>}
          />
        </Routes>
      </main>
    </BrowserRouter>
  </StrictMode>,
);
