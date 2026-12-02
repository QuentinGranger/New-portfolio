import React from "react";
import { Link } from "react-router-dom";
import { projectPath } from "../seo/metadata";

export default function ProjectLinks({ project, showDetailLink = false }) {
  const detailLink = showDetailLink && (
    <Link className="button-outline" to={projectPath(project)}>
      FICHE DU PROJET ↗
    </Link>
  );

  return (
    <>
      {project.liveUrl ? (
        <a className="button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
          {project.liveLabel} ↗
        </a>
      ) : detailLink}
      {project.sourceUrl && (
        <a
          className={project.liveUrl ? "button-outline" : "button-primary"}
          href={project.sourceUrl}
          target="_blank"
          rel="noreferrer"
        >
          VOIR LE CODE ↗
        </a>
      )}
      {project.liveUrl && detailLink}
    </>
  );
}
