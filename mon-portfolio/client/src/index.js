import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const container = document.getElementById("root");
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
const path = window.location.pathname.replace(/\/+$/, "") || "/";
// Query-based gallery states are applied on the client over the canonical page.
if (container.dataset.prerendered === path && !window.location.search) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
