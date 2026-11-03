import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import Header from "./shared/header";
import { ArcadeProvider, useArcade } from "./shared/ArcadeContext";
import { RouteMotion, ScreenIgnition } from "./shared/Motion";
import { ControlDeck, ControlsProvider } from "./shared/ArcadeControls";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Project from "./pages/Project";
import Seo from "./seo/Seo";
import "./App.css";
import "./Motion.css";

function Cabinet() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const {
    sound,
    toggleSound,
    effects,
    toggleEffects,
    play,
    motionEnabled,
    toggleMotion,
    reducedMotion,
  } = useArcade();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (!document.activeElement?.closest("[data-arcade-controller]")) {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
  }, [pathname]);
  useEffect(() => {
    const shortcuts = {
      1: "/",
      2: "/menu",
      3: "/portfolio",
      4: "/about",
      5: "/contact",
    };
    const onKey = (event) => {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.target.closest(
          'input, textarea, select, [contenteditable="true"], dialog',
        )
      )
        return;
      if (shortcuts[event.key]) {
        event.preventDefault();
        play("select");
        navigate(shortcuts[event.key]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate, play]);
  return (
    <div
      className={`arcade ${effects ? "effects-on" : "effects-off"} ${motionEnabled ? "motion-on" : "motion-off"}`}
    >
      <Seo />
      <a className="skip-link" href="#main-content">
        Aller au contenu
      </a>
      <div className="cabinet-marquee">
        <Link
          to="/"
          aria-label="Quentin Savigny, accueil"
          className="marquee-brand"
        >
          <span className="pixel-mark" aria-hidden="true">
            QS
          </span>
          <span>
            QUENTIN SAVIGNY<small>CREATIVE ARCADE SYSTEM</small>
          </span>
        </Link>
        <span className="marquee-edition">
          ORIGINAL PORTFOLIO <b>VOL. 01</b>
        </span>
        <div className="power">
          <i /> POWER ON
        </div>
      </div>
      <div className="cabinet">
        <span className="screw screw-tl" aria-hidden="true" />
        <span className="screw screw-tr" aria-hidden="true" />
        <div className="screen-rim">
          <div className="crt-screen">
            <ScreenIgnition />
            <div className="screen-hud">
              <span>
                <i className="status-dot" /> PLAYER 1 <b>QUENTIN</b>
              </span>
              <span className="hud-center">
                ART DIRECTION · MOTION · DESIGN
              </span>
              <span>
                CREDIT <b>01</b>
              </span>
            </div>
            <Header />
            <main id="main-content" tabIndex="-1">
              <RouteMotion key={pathname}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/menu" element={<Menu />} />
                  <Route path="/portfolio" element={<Portfolio />} />
                  <Route path="/portfolio/:projectId" element={<Project />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </RouteMotion>
            </main>
            <div className="screen-bottom">
              <span>© {new Date().getFullYear()} QUENTIN SAVIGNY</span>
              <span>DESIGNED TO PLAY. BUILT TO CREATE.</span>
              <span className="system-ready">
                SYSTEM READY <i className="status-dot" />
              </span>
            </div>
          </div>
        </div>
        <div className="monitor-label">
          <span>QS® COLOR SYSTEM</span>
          <span>STEREO · RGB · 60 HZ</span>
        </div>
        <ControlDeck />
        <span className="screw screw-bl" aria-hidden="true" />
        <span className="screw screw-br" aria-hidden="true" />
      </div>
      <footer className="cabinet-footer">
        <span>UNE PIÈCE DANS LA MACHINE. UNE IDÉE DANS LA TÊTE.</span>
        <div>
          <button onClick={toggleSound} aria-pressed={sound}>
            SON <b>{sound ? "ON" : "OFF"}</b>
          </button>
          <span aria-hidden="true">/</span>
          <button onClick={toggleEffects} aria-pressed={effects}>
            EFFET CRT <b>{effects ? "ON" : "OFF"}</b>
          </button>
          <span aria-hidden="true">/</span>
          <button
            onClick={toggleMotion}
            aria-pressed={motionEnabled}
            disabled={reducedMotion}
            title={
              reducedMotion
                ? "Animations réduites selon les préférences de votre appareil"
                : "Activer ou désactiver les animations"
            }
          >
            ANIM.{" "}
            <b>{reducedMotion ? "RÉDUITES" : motionEnabled ? "ON" : "OFF"}</b>
          </button>
        </div>
      </footer>
    </div>
  );
}
export function ArcadeSite() {
  return (
    <ArcadeProvider>
      <ControlsProvider>
        <Cabinet />
      </ControlsProvider>
    </ArcadeProvider>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <ArcadeSite />
    </BrowserRouter>
  );
}
