import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useArcade } from "./ArcadeContext";
const items = [
  ["/", "START", "Accueil"],
  ["/menu", "CHARACTER", "Expertises"],
  ["/portfolio", "GALLERY", "Projets"],
  ["/about", "PLAYER", "Parcours"],
  ["/contact", "CONTINUE?", "Contact"],
];
export default function Header() {
  const { play } = useArcade();
  const { pathname } = useLocation();
  const index = items.findIndex(([to]) => to === pathname);
  return (
    <nav className="game-nav" aria-label="Navigation principale">
      {items.map(([to, label, subtitle], index) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          onClick={() => play("select")}
        >
          <span className="nav-number">0{index + 1}</span>
          <span>
            {label}
            <small>{subtitle}</small>
          </span>
          <span className="nav-arrow" aria-hidden="true">
            ↗
          </span>
        </NavLink>
      ))}
      {index >= 0 && (
        <span
          className="nav-indicator"
          style={{ "--nav-index": index }}
          aria-hidden="true"
        />
      )}
    </nav>
  );
}
