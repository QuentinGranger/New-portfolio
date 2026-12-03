import React, {
  createContext,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useArcade } from "./ArcadeContext";
import Joystick from "./Joystick";
import "./Joystick.css";

const ControlsContext = createContext(null);
const pages = ["/", "/menu", "/portfolio", "/about", "/contact"];
const names = ["ACCUEIL", "EXPERTISES", "GALERIE", "PARCOURS", "CONTACT"];

export function ControlsProvider({ children }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { play, motionEnabled } = useArcade();
  const handler = useRef(null);
  const [info, setInfo] = useState(null);
  const register = useCallback((owner, current) => {
    handler.current = { owner, current };
    return () => {
      if (handler.current?.owner === owner) {
        handler.current = null;
        setInfo(null);
      }
    };
  }, []);
  const updateInfo = useCallback((owner, next) => {
    if (handler.current?.owner !== owner) return;
    setInfo((previous) =>
      previous && Object.keys(next).every((key) => previous[key] === next[key])
        ? previous
        : next,
    );
  }, []);
  const move = useCallback(
    (direction) => {
      if (handler.current?.current.current.move?.(direction)) return;
      play();
      if (direction === "left" || direction === "right") {
        const current = Math.max(0, pages.indexOf(pathname));
        navigate(
          pages[
            (current + (direction === "right" ? 1 : -1) + pages.length) %
              pages.length
          ],
        );
      } else {
        const target = document.querySelector("dialog[open]") || window;
        target.scrollBy({
          top:
            (direction === "down" ? 1 : -1) *
            Math.min(250, window.innerHeight * 0.35),
          behavior: motionEnabled ? "smooth" : "auto",
        });
      }
    },
    [navigate, pathname, play, motionEnabled],
  );
  const confirm = useCallback(() => {
    play("select");
    if (handler.current?.current.current.confirm)
      return handler.current.current.current.confirm();
    navigate(
      pathname === "/" ? "/portfolio" : pathname === "/about" ? "/contact" : "/",
    );
  }, [navigate, pathname, play]);
  const back = useCallback(() => {
    play("select");
    if (handler.current?.current.current.back)
      return handler.current.current.current.back();
    navigate(pathname === "/" ? "/contact" : "/");
  }, [navigate, pathname, play]);
  const fallback = {
    title: "NAVIGATION",
    selection: names[pages.indexOf(pathname)] || "RETOUR AU JEU",
    hint: "← → pages · ↑ ↓ défiler",
    confirmLabel:
      pathname === "/"
        ? "PROJETS"
        : pathname === "/about"
          ? "CONTACT"
          : "ACCUEIL",
    backLabel: pathname === "/" ? "CONTACT" : "ACCUEIL",
  };
  return (
    <ControlsContext.Provider
      value={{
        register,
        updateInfo,
        move,
        confirm,
        back,
        info: info || fallback,
      }}
    >
      {children}
    </ControlsContext.Provider>
  );
}

export function usePageControls(config) {
  const { register, updateInfo } = useContext(ControlsContext);
  const owner = useRef(Symbol("page-controls"));
  const current = useRef(config);
  useLayoutEffect(() => {
    current.current = config;
  });
  useLayoutEffect(() => register(owner.current, current), [register]);
  const {
    title,
    selection,
    hint,
    confirmLabel,
    backLabel = "ACCUEIL",
    disabled = false,
  } = config;
  useLayoutEffect(() => {
    updateInfo(owner.current, {
      title,
      selection,
      hint,
      confirmLabel,
      backLabel,
      disabled,
    });
  }, [updateInfo, title, selection, hint, confirmLabel, backLabel, disabled]);
}

export function ControlDeck({ modal = false }) {
  const { move, confirm, back, info } = useContext(ControlsContext);
  const [collapsed, setCollapsed] = useState(false);
  const panelId = useId();
  return (
    <div
      className={`control-deck arcade-controls ${modal ? "modal-controls" : ""} ${collapsed ? "controls-collapsed" : ""}`}
      data-arcade-controller
    >
      <button
        className="controls-toggle"
        onClick={() => setCollapsed((value) => !value)}
        aria-expanded={!collapsed}
        aria-controls={panelId}
      >
        {collapsed ? "AFFICHER LES COMMANDES ↑" : "REPLIER LES COMMANDES ↓"}
      </button>
      <div id={panelId} className="controls-panel" hidden={collapsed}>
        <Joystick onMove={move} onConfirm={confirm} disabled={info.disabled} />
        <div className="controls-readout">
          <span className="eyebrow">{info.title}</span>
          <output aria-live="polite" aria-atomic="true">
            {info.selection}
          </output>
          <small>{info.hint}</small>
          <span className="controls-instruction">
            Glissez le levier ou utilisez les flèches. Appuyez au centre pour
            valider.
          </span>
        </div>
        <div className="deck-buttons">
          <button
            className="arcade-control control-a"
            onClick={confirm}
            disabled={info.disabled}
            aria-label={`A : ${info.confirmLabel.toLowerCase()}`}
          >
            <span>A</span>
            <small>{info.confirmLabel}</small>
          </button>
          <button
            className="arcade-control control-b"
            onClick={back}
            aria-label={`B : ${info.backLabel.toLowerCase()}`}
          >
            <span>B</span>
            <small>{info.backLabel}</small>
          </button>
        </div>
      </div>
      {collapsed && (
        <span className="collapsed-selection">
          {info.title} / {info.selection}
        </span>
      )}
    </div>
  );
}
