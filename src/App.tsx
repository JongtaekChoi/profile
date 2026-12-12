import "./App.css";

import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import Main from "./pages/Main";
import { PRIVACY, SUPPORT } from "./pages/scrollStitchLegal";

// Main stays static (first screen). Everything else is split per route.
const BlogList = lazy(() => import("./pages/BlogList"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Projects = lazy(() => import("./pages/Projects"));
const CubeBrainTrainer = lazy(() => import("./pages/projects/CubeBrainTrainer"));
const Sansu = lazy(() => import("./pages/projects/Sansu"));
const ScrollStitch = lazy(() => import("./pages/projects/ScrollStitch"));
const ScrollStitchLegalPage = lazy(() => import("./pages/ScrollStitchLegalPage"));
const TacticsBoard = lazy(() => import("./pages/TacticsBoard"));

function App() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/tactics-board" element={<TacticsBoard />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />

      <Route path="/blog" element={<BlogList />} />
      <Route path="/blog/:slug" element={<BlogPost />} />

      <Route path="/projects" element={<Projects />} />
      <Route path="/projects/cube-brain-trainer" element={<CubeBrainTrainer />} />
      <Route path="/projects/sansu" element={<Sansu />} />
      <Route path="/projects/scroll-stitch" element={<ScrollStitch />} />

      {/* Both are App Store submission requirements and go in the listing, so
          the paths must stay put once entered there. */}
      <Route
        path="/scroll-stitch/privacy"
        element={<ScrollStitchLegalPage pages={PRIVACY} />}
      />
      <Route
        path="/scroll-stitch/support"
        element={<ScrollStitchLegalPage pages={SUPPORT} />}
      />

      {/* Backward compatibility for old links */}
      <Route path="/profile" element={<Navigate to="/" replace />} />
      <Route path="/profile/" element={<Navigate to="/" replace />} />
      <Route
        path="/profile/tactics-board"
        element={<Navigate to="/tactics-board" replace />}
      />
      <Route
        path="/profile/privacy-policy"
        element={<Navigate to="/privacy-policy" replace />}
      />
    </Routes>
    </Suspense>
  );
}

export default App;
