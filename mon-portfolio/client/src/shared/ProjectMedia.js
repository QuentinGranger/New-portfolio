import React from "react";

export default function ProjectMedia({ project, playable = true }) {
  return (
    <div
      className="dialog-image"
      style={{ backgroundColor: project.imageBackground }}
    >
      {project.video && playable ? (
        <video
          key={project.id}
          controls
          muted
          playsInline
          preload="metadata"
          poster={project.image}
          aria-label={`Vidéo du projet ${project.name}`}
        >
          <source src={project.video} type="video/mp4" />
          Votre navigateur ne peut pas lire cette vidéo.{" "}
          <a href={project.video}>Ouvrir la vidéo</a>.
        </video>
      ) : (
        <img src={project.image} alt={project.name} />
      )}
    </div>
  );
}
