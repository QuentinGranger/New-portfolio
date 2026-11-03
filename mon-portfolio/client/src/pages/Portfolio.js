import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  projects,
  projectFilters as filters,
  matchesProject as matches,
} from "../data/projects";
import { useArcade } from "../shared/ArcadeContext";
import { useGridMotion } from "../shared/Motion";
import { ControlDeck, usePageControls } from "../shared/ArcadeControls";
import ProjectMedia from "../shared/ProjectMedia";
import { projectPath } from "../seo/metadata";
export default function Portfolio() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const filter = filters.some(([id]) => id === params.get("filter"))
    ? params.get("filter")
    : "all";
  const selected = projects.find(
    (project) => project.id === params.get("project"),
  );
  const filtered = projects.filter((project) => matches(project, filter));
  const dialog = useRef(null);
  const grid = useRef(null);
  const [activeId, setActiveId] = useState(null);
  const [controlled, setControlled] = useState(false);
  const activeProject =
    filtered.find((project) => project.id === activeId) || filtered[0];
  const active = useRef(activeProject);
  active.current = activeProject;
  const captureGrid = useGridMotion(grid, filter);
  const lastProject = useRef(selected);
  const displayedProject = selected || lastProject.current;
  const returnFocus = useRef(null);
  const { play, motionEnabled } = useArcade();
  useEffect(() => {
    const element = dialog.current;
    if (selected) lastProject.current = selected;
    if (selected && element && !element.open) {
      returnFocus.current = document.activeElement;
      element.showModal();
    }
    if (!selected && element?.open) {
      element.close();
      returnFocus.current?.focus?.({ preventScroll: true });
    }
    if (selected) {
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previous;
      };
    }
  }, [selected]);
  const close = () => {
    const next = new URLSearchParams(params);
    next.delete("project");
    setParams(next);
  };
  const chooseFilter = (value) => {
    play();
    captureGrid();
    setActiveId(null);
    setControlled(false);
    setParams(value === "all" ? {} : { filter: value });
  };
  const open = (project, withSound = true) => {
    if (withSound) play("select");
    setActiveId(project.id);
    setControlled(true);
    const next = new URLSearchParams(params);
    next.set("project", project.id);
    setParams(next);
  };
  const stepPreview = (step) => {
    const index = filtered.findIndex((project) => project.id === selected?.id);
    const next = (index + step + filtered.length) % filtered.length;
    if (filtered[next]) open(filtered[next], false);
  };
  usePageControls({
    title: selected ? "APERÇU DU PROJET" : "CHOISIR UN PROJET",
    selection: selected?.name || activeProject?.name || "AUCUN PROJET",
    hint: selected
      ? "← → projets · ↑ ↓ défiler · B fermer"
      : "← ↑ ↓ → sélection · A ouvrir · B retour",
    confirmLabel: selected ? "SUIVANT" : "OUVRIR",
    backLabel: selected ? "FERMER" : "RETOUR",
    disabled: !activeProject,
    move: (direction) => {
      if (!filtered.length) return true;
      if (selected) {
        if (direction === "left" || direction === "right") {
          stepPreview(direction === "right" ? 1 : -1);
          play();
          return true;
        }
        return false;
      }
      const index = Math.max(
        0,
        filtered.findIndex((project) => project.id === active.current?.id),
      );
      let next;
      if (direction === "left" || direction === "right") {
        next =
          (index + (direction === "right" ? 1 : -1) + filtered.length) %
          filtered.length;
      } else {
        const columns = getComputedStyle(
          grid.current,
        ).gridTemplateColumns.split(/\s+/).length;
        const column = index % columns;
        const count = Math.ceil((filtered.length - column) / columns);
        const row =
          (Math.floor(index / columns) +
            (direction === "down" ? 1 : -1) +
            count) %
          count;
        next = row * columns + column;
      }
      active.current = filtered[next];
      setActiveId(active.current.id);
      setControlled(true);
      play();
      grid.current
        .querySelector(`[data-project-id="${active.current.id}"]`)
        ?.scrollIntoView({
          block: "center",
          behavior: motionEnabled ? "smooth" : "auto",
        });
      return true;
    },
    confirm: () => {
      if (selected) stepPreview(1);
      else if (activeProject) open(activeProject, false);
    },
    back: () => (selected ? close() : navigate("/menu")),
  });
  return (
    <section className="page-content gallery-page">
      <div className="page-heading" data-reveal>
        <div>
          <p className="eyebrow">STAGE 02 / LA CRÉATIVITÉ EN ACTION</p>
          <h1>
            PROJECT <span>GALLERY</span>
          </h1>
        </div>
        <p>
          {String(projects.length).padStart(2, "0")} projets à explorer.
          <br />À chaque idée, son univers.
        </p>
      </div>
      <div className="gallery-toolbar">
        <div className="filter-list" aria-label="Filtrer les projets">
          {filters.map(([value, label]) => (
            <button
              key={value}
              className={filter === value ? "is-active" : ""}
              aria-pressed={filter === value}
              onClick={() => chooseFilter(value)}
            >
              {label}
              <small>
                {projects.filter((project) => matches(project, value)).length}
              </small>
            </button>
          ))}
        </div>
        <span className="result-count" aria-live="polite">
          {String(filtered.length).padStart(2, "0")} / {projects.length}
        </span>
      </div>
      <div className="project-grid" ref={grid}>
        {filtered.map((project, index) => (
          <Link
            key={project.id}
            data-project-id={project.id}
            className={`project-card ${controlled && activeProject?.id === project.id ? "controller-selected" : ""}`}
            to={projectPath(project)}
            onClick={(event) => {
              if (
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.altKey ||
                event.shiftKey
              )
                return;
              event.preventDefault();
              open(project);
            }}
            aria-label={`Ouvrir ${project.name}`}
          >
            <div
              className={`project-image ${project.imageFit === "contain" ? "project-image-contained" : ""}`}
              style={{ backgroundColor: project.imageBackground }}
            >
              <img
                src={project.image}
                alt={project.name}
                loading={index < 4 ? "eager" : "lazy"}
              />
              <span className="project-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="project-open" aria-hidden="true">
                {project.video ? "▶" : "↗"}
              </span>
            </div>
            <div className="project-caption">
              <h2>{project.name}</h2>
              <span>{project.type}</span>
            </div>
          </Link>
        ))}
      </div>
      <p className="gallery-end">
        <span>◆</span> VOUS AVEZ ATTEINT LA FIN DU NIVEAU. <span>◆</span>
      </p>
      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby="project-title"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="dialog-frame">
          {displayedProject && (
            <>
              <div className="dialog-top">
                <span>PROJECT FILE / {displayedProject.type}</span>
                <button
                  className="close-dialog"
                  onClick={close}
                  aria-label="Fermer le projet"
                >
                  FERMER <kbd>ESC</kbd> ×
                </button>
              </div>
              <ProjectMedia project={displayedProject} playable={!!selected} />
              <div className="dialog-caption">
                <div>
                  <p className="eyebrow">
                    QUENTIN SAVIGNY / {displayedProject.type}
                  </p>
                  <h2 id="project-title">{displayedProject.name}</h2>
                  <p>{displayedProject.description}</p>
                  <ul
                    className="project-tags"
                    aria-label="Catégories du projet"
                  >
                    {displayedProject.categories.map((category) => (
                      <li key={category}>
                        {filters.find(([id]) => id === category)?.[1]}
                      </li>
                    ))}
                  </ul>
                  {displayedProject.tools && (
                    <p className="project-tools">
                      {displayedProject.tools.join(" · ")}
                    </p>
                  )}
                </div>
                <div className="project-links">
                  <Link
                    className="button-outline"
                    to={projectPath(displayedProject)}
                  >
                    FICHE DU PROJET ↗
                  </Link>
                  {displayedProject.sourceUrl && (
                    <a
                      className="button-primary"
                      href={displayedProject.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      VOIR LE CODE ↗
                    </a>
                  )}
                  <a
                    className="button-outline"
                    href={displayedProject.video || displayedProject.image}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {displayedProject.video
                      ? "OUVRIR LA VIDÉO ↗"
                      : "OUVRIR LE VISUEL ↗"}
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
        <ControlDeck modal />
      </dialog>
    </section>
  );
}
