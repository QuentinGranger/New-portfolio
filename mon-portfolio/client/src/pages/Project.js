import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { projects, projectFilters } from "../data/projects";
import { projectPath } from "../seo/metadata";
import { usePageControls } from "../shared/ArcadeControls";
import ProjectMedia from "../shared/ProjectMedia";
import NotFound from "./NotFound";

export default function Project() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const index = projects.findIndex((project) => project.id === projectId);
  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  usePageControls({
    title: "FICHE DU PROJET",
    selection: project?.name || "PROJET INTROUVABLE",
    hint: "← → projets · ↑ ↓ défiler · B galerie",
    confirmLabel: "SUIVANT",
    backLabel: "GALERIE",
    disabled: !project,
    move: (direction) => {
      if (!project || (direction !== "left" && direction !== "right"))
        return false;
      navigate(projectPath(direction === "left" ? previous : next));
      return true;
    },
    confirm: () => project && navigate(projectPath(next)),
    back: () => navigate("/portfolio"),
  });
  if (!project) return <NotFound />;
  return (
    <article className="page-content project-detail">
      <nav className="project-breadcrumb" aria-label="Fil d’Ariane">
        <Link to="/">Accueil</Link>
        <span aria-hidden="true"> / </span>
        <Link to="/portfolio">Projets</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{project.name}</span>
      </nav>
      <div className="page-heading">
        <div>
          <p className="eyebrow">PROJECT FILE / {project.type}</p>
          <h1>{project.name}</h1>
        </div>
      </div>
      <ProjectMedia project={project} />
      <div className="project-detail-copy">
        <p>{project.description}</p>
        <ul className="project-tags" aria-label="Catégories du projet">
          {project.categories.map((category) => (
            <li key={category}>
              <Link to={`/portfolio?filter=${category}`}>
                {projectFilters.find(([id]) => id === category)?.[1]}
              </Link>
            </li>
          ))}
        </ul>
        {project.tools && (
          <p className="project-tools">{project.tools.join(" · ")}</p>
        )}
        <div className="inline-actions">
          {project.sourceUrl && (
            <a
              className="button-primary"
              href={project.sourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              VOIR LE CODE ↗
            </a>
          )}
          <a
            className="button-outline"
            href={project.video || project.image}
            target="_blank"
            rel="noreferrer"
          >
            {project.video ? "OUVRIR LA VIDÉO ↗" : "OUVRIR LE VISUEL ↗"}
          </a>
          <Link className="text-link" to="/contact">
            PARLONS DE VOTRE PROJET ↗
          </Link>
        </div>
      </div>
      <nav className="project-pagination" aria-label="Autres projets">
        <Link to={projectPath(previous)}>← {previous.name}</Link>
        <Link to="/portfolio">TOUS LES PROJETS</Link>
        <Link to={projectPath(next)}>{next.name} →</Link>
      </nav>
    </article>
  );
}
