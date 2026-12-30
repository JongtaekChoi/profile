import "./index.css";
import { Buffer } from "buffer";
(globalThis as typeof globalThis & { Buffer: typeof Buffer }).Buffer = Buffer;

import App from "./App.tsx";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

const base = import.meta.env.BASE_URL;
const legacy = window.location.hash.match(/^#\/(.*)$/);
let navigating = false;
// Preserve previously shared URLs, including app-store support/privacy routes.
if (legacy && window.location.pathname.replace(/\/$/, "") === base.replace(/\/$/, "")) {
  const [rawPath, query] = legacy[1].replace(/^profile(?:\/|$)/, "").split("?");
  const path = rawPath.replace(/^\/+|\/+$/g, "");
  // Never reinterpret arbitrary fragments as external URLs.
  if (/^[a-z0-9/-]*$/i.test(path) && !path.includes("//")) {
    const destination = base + (path ? path + "/" : "") + (query ? "?" + query : "");
    if (path) {
      navigating = true;
      window.location.replace(destination);
    } else {
      window.history.replaceState(window.history.state, "", destination);
    }
  }
}
if (!navigating) {
  const root = document.getElementById("root")!;
  const app = <BrowserRouter basename={base}><App /></BrowserRouter>;
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
