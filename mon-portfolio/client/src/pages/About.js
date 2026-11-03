import React from "react";
import { Link } from "react-router-dom";
const skills = [
  [
    "DIRECTION ARTISTIQUE",
    "Identité visuelle, stratégie de marque, conception de campagnes et cohérence des univers.",
  ],
  [
    "MOTION & IMAGE",
    "After Effects, Blender, animation 2D / 3D et création de contenus visuels.",
  ],
  [
    "DESIGN & DIGITAL",
    "Photoshop, Illustrator, InDesign, Figma et conception d’interfaces.",
  ],
  [
    "DÉVELOPPEMENT",
    "HTML, CSS, JavaScript et React. Du prototype à une expérience interactive.",
  ],
];
export default function About() {
  return (
    <section className="page-content about-page">
      <div className="page-heading" data-reveal>
        <div>
          <p className="eyebrow">STAGE 03 / DERRIÈRE LES PIXELS</p>
          <h1>
            MEET THE <span>PLAYER</span>
          </h1>
        </div>
        <p>
          La curiosité comme moteur.
          <br />
          La création comme terrain de jeu.
        </p>
      </div>
      <div className="about-intro">
        <div className="about-photo" data-reveal>
          <img src="/img/PhotoCafé.png" alt="Quentin Savigny" />
          <span>PLAYER 01 / PARIS, FR</span>
        </div>
        <div className="about-copy" data-reveal data-motion-delay="65">
          <p className="eyebrow">QUENTIN SAVIGNY</p>
          <h2>
            DES IDÉES.
            <br />
            DU MOUVEMENT.
            <br />
            <span>DU CARACTÈRE.</span>
          </h2>
          <p>
            Directeur artistique et motion designer, je construis des univers
            visuels à la croisée du graphisme, de l’image et du digital.
          </p>
          <p>
            Mon parcours en direction artistique à Digital Campus et en
            développement web chez O’Clock me permet de passer de l’idée à sa
            réalisation. J’aime les projets où l’on peut raconter, expérimenter
            et faire le lien entre design et technologie.
          </p>
          <div className="inline-actions">
            <Link to="/contact" className="button-primary">
              FAISONS ÉQUIPE ↗
            </Link>
            <a
              className="text-link"
              href="/CV-Quentin.pdf"
              download="CV-Quentin-Savigny.pdf"
            >
              ↓ MON CV
            </a>
          </div>
        </div>
      </div>
      <div className="section-label">
        <span>PLAYER LOADOUT</span>
        <span>LES OUTILS DU JEU</span>
      </div>
      <div className="skill-grid">
        {skills.map(([title, text], index) => (
          <article key={title} data-reveal data-motion-delay={index * 45}>
            <span className="skill-number">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <div className="section-label">
        <span>CHECKPOINTS</span>
        <span>QUELQUES ÉTAPES DU PARCOURS</span>
      </div>
      <div className="timeline">
        <article data-reveal>
          <span>FREELANCE</span>
          <h3>Direction artistique</h3>
          <p>
            Identités de marque, campagnes et contenus digitaux. Des échanges
            directs, de la conception à la réalisation.
          </p>
        </article>
        <article data-reveal data-motion-delay="45">
          <span>CROSSFIT GENAS</span>
          <h3>Graphisme & contenus</h3>
          <p>
            Création de supports de communication et de contenus dans l’univers
            du sport.
          </p>
        </article>
        <article data-reveal data-motion-delay="90">
          <span>CLAYENS / CARRÉ BLANC</span>
          <h3>Communication & projets</h3>
          <p>
            Communication visuelle et coordination de projets avec les équipes
            créatives.
          </p>
        </article>
      </div>
    </section>
  );
}
