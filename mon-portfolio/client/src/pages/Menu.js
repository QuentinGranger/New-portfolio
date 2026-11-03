import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { characters } from "../data/characters";
import { useArcade } from "../shared/ArcadeContext";
import { usePageControls } from "../shared/ArcadeControls";
export default function Menu() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(0);
  const [direction, setDirection] = useState(1);
  const selection = useRef(0);
  const { play, motionEnabled } = useArcade();
  const character = characters[selected];
  const choose = useCallback(
    (next, step) => {
      setDirection(step || (next >= selection.current ? 1 : -1));
      selection.current = next;
      setSelected(next);
      play();
    },
    [play],
  );
  usePageControls({
    title: "CHOISIR UNE EXPERTISE",
    selection: character.name,
    hint: "← → personnage · ↑ ↓ défiler",
    confirmLabel: "CHOISIR",
    move: (direction) => {
      if (direction !== "left" && direction !== "right") return false;
      const step = direction === "right" ? 1 : -1;
      choose(
        (selection.current + step + characters.length) % characters.length,
        step,
      );
      document
        .querySelector(".character-layout")
        ?.scrollIntoView({
          block: "center",
          behavior: motionEnabled ? "smooth" : "auto",
        });
      return true;
    },
    confirm: () => navigate(`/portfolio?filter=${character.filter}`),
  });
  useEffect(() => {
    const move = (event) => {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.metaKey ||
        event.ctrlKey ||
        event.target.closest("input, textarea, select")
      )
        return;
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      const step = event.key === "ArrowRight" ? 1 : -1;
      choose(
        (selection.current + step + characters.length) % characters.length,
        step,
      );
    };
    window.addEventListener("keydown", move);
    return () => window.removeEventListener("keydown", move);
  }, [choose]);
  return (
    <section className="page-content character-page">
      <div className="page-heading" data-reveal>
        <div>
          <p className="eyebrow">STAGE 01 / CHOISIR SON UNIVERS</p>
          <h1>
            CHARACTER <span>SELECT</span>
          </h1>
        </div>
        <p>
          Un joueur.
          <br />
          Quatre façons de créer.
        </p>
      </div>
      <div
        className="character-layout"
        style={{
          "--character-color": character.color,
          "--select-direction": direction,
        }}
      >
        <div className="character-preview" key={`portrait-${character.id}`}>
          <span className="character-watermark" aria-hidden="true">
            P{character.number}
          </span>
          <img
            key={character.id}
            src={character.image}
            alt={`Avatar pixel art : ${character.name.toLowerCase()}`}
          />
          <span className="character-preview-caption">
            Q. SAVIGNY <span>PLAYER {character.number}</span>
          </span>
        </div>
        <div className="character-details" key={`details-${character.id}`}>
          <p className="eyebrow">CLASSE {character.number} / 04</p>
          <h2>{character.name}</h2>
          <p className="character-description">{character.description}</p>
          <div className="loadout">
            <span className="eyebrow">ÉQUIPEMENT</span>
            {character.skills.map((skill, i) => (
              <div key={skill}>
                <span>0{i + 1}</span>
                {skill}
                <b aria-hidden="true">◆</b>
              </div>
            ))}
          </div>
          <Link
            className="button-primary"
            to={`/portfolio?filter=${character.filter}`}
            onClick={() => play("select")}
          >
            CHOISIR CET UNIVERS <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <div className="character-choices" aria-label="Choisir une expertise">
        {characters.map((item, i) => (
          <button
            key={item.id}
            className={i === selected ? "is-selected" : ""}
            aria-pressed={i === selected}
            onClick={() => choose(i)}
          >
            <span className="choice-number">P{item.number}</span>
            <img src={item.image} alt="" />
            <span>{item.short}</span>
            {i === selected && <b aria-hidden="true">◀</b>}
          </button>
        ))}
      </div>
      <p className="controls-help">
        <kbd>←</kbd>
        <kbd>→</kbd> POUR CHANGER DE PERSONNAGE{" "}
        <span>OU CLIQUEZ SUR UN PORTRAIT</span>
      </p>
    </section>
  );
}
