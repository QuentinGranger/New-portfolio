import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { projects } from "../data/projects";
import { projectPath } from "../seo/metadata";
import { useArcade } from "../shared/ArcadeContext";
export default function Home() {
  const navigate = useNavigate();
  const { play } = useArcade();
  useEffect(() => {
    const start = (event) => {
      if (
        event.key !== "Enter" ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.target.closest("a, button, input, textarea, select")
      )
        return;
      event.preventDefault();
      play("select");
      navigate("/menu");
    };
    window.addEventListener("keydown", start);
    return () => window.removeEventListener("keydown", start);
  }, [navigate, play]);
  const featured = ["crossfit-games", "alouette", "ironman"]
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean);
  return (
    <div className="home-page">
      <div className="home-stage">
        <div className="home-copy">
          <p className="eyebrow">
            <span className="pixel-star">✳</span> INSERT A LITTLE CREATIVITY
          </p>
          <h1 className="hero-title" aria-label="Quentin Savigny">
            <span className="hero-line">QUENTIN</span>
            <span className="hero-line hero-line-accent">SAVIGNY</span>
            <i aria-hidden="true">®</i>
          </h1>
          <div className="hero-profession">
            <span>DIRECTEUR ARTISTIQUE</span>
            <span className="profession-cross">+</span>
            <span>MOTION DESIGNER</span>
          </div>
          <p className="hero-intro">
            Des idées, du caractère, et quelques pixels.
            <br />
            Bienvenue dans mon terrain de jeu créatif.
          </p>
          <Link to="/menu" className="start-cta" onClick={() => play("select")}>
            <span className="play-triangle" aria-hidden="true">
              ▶
            </span>
            <span>
              PRESS START<small>EXPLORER MON UNIVERS</small>
            </span>
            <kbd>↵</kbd>
          </Link>
          <a
            className="cv-link"
            href="/CV-Quentin.pdf"
            download="CV-Quentin-Savigny.pdf"
          >
            ↓ TÉLÉCHARGER MON CV <span>PDF</span>
          </a>
        </div>
        <div className="hero-art">
          <div className="art-corner-label">
            PLAYER SELECTED <span>01 / 04</span>
          </div>
          <div className="portrait-wrap">
            <span className="portrait-grid" aria-hidden="true" />
            <img
              src="/img/DirecteurArtistique.png"
              alt="Avatar pixel art de Quentin Savigny, directeur artistique"
              fetchpriority="high"
            />
            <span className="portrait-name" aria-hidden="true">
              Q. SAVIGNY
            </span>
          </div>
          <div className="portrait-caption">
            <span className="status-dot" />
            <span>PARIS, FRANCE</span>
            <b>CREATIVE CLASS</b>
          </div>
        </div>
      </div>
      <div className="home-levels" data-reveal>
        <div className="levels-label">
          <span className="eyebrow">SELECTED WORK</span>
          <h2>
            UN APERÇU
            <br />
            DE LA PARTIE.
          </h2>
          <Link to="/portfolio">
            TOUS LES PROJETS <span>↗</span>
          </Link>
        </div>
        <div className="featured-projects">
          {featured.map((project, index) => (
            <Link
              key={project.id}
              to={projectPath(project)}
              className="featured-card"
              onClick={() => play("select")}
            >
              <div className="featured-image">
                <img src={project.image} alt="" loading="lazy" />
                <span>0{index + 1}</span>
                <i aria-hidden="true">↗</i>
              </div>
              <div className="featured-caption">
                <span>{project.name}</span>
                <small>{project.type}</small>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
