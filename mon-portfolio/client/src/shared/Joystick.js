import React, { useCallback, useEffect, useId, useRef, useState } from "react";

const directions = {
  left: [-22, 0, "Gauche", "←"],
  right: [22, 0, "Droite", "→"],
  up: [0, -22, "Haut", "↑"],
  down: [0, 22, "Bas", "↓"],
};
const keys = {
  ArrowLeft: "left",
  ArrowRight: "right",
  ArrowUp: "up",
  ArrowDown: "down",
};

export default function Joystick({ onMove, onConfirm, disabled = false }) {
  const helpId = useId();
  const [position, setPosition] = useState({ x: 0, y: 0, direction: null });
  const gesture = useRef(null);
  const frame = useRef(null);
  const suppressClick = useRef(false);
  const keyboardAt = useRef(0);
  const actions = useRef({ onMove, onConfirm });
  actions.current = { onMove, onConfirm };

  const stop = useCallback(() => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    gesture.current = null;
    setPosition({ x: 0, y: 0, direction: null });
  }, []);
  useEffect(() => {
    const cancel = () => {
      if (gesture.current) suppressClick.current = true;
      stop();
    };
    const visibility = () => {
      if (document.hidden) cancel();
    };
    window.addEventListener("blur", cancel);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.removeEventListener("blur", cancel);
      document.removeEventListener("visibilitychange", visibility);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [stop]);
  useEffect(() => {
    if (disabled) stop();
  }, [disabled, stop]);

  const repeat = (now) => {
    const held = gesture.current;
    if (!held) return;
    if (held.direction && now >= held.nextAt) {
      held.nextAt = now + 160;
      actions.current.onMove(held.direction);
    }
    frame.current = requestAnimationFrame(repeat);
  };
  const engage = (direction, now) => {
    const held = gesture.current;
    if (!held || held.direction === direction) return;
    held.direction = direction;
    held.nextAt = now + 420;
    if (direction) {
      held.moved = true;
      actions.current.onMove(direction);
    }
  };
  const start = (event, direction = null) => {
    if (
      disabled ||
      (event.button !== undefined && event.button !== 0) ||
      gesture.current
    )
      return;
    suppressClick.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
    gesture.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      direction: null,
      moved: false,
      pad: !!direction,
      nextAt: 0,
    };
    if (direction) {
      const [x, y] = directions[direction];
      setPosition({ x, y, direction });
      engage(direction, performance.now());
    }
    frame.current = requestAnimationFrame(repeat);
  };
  const drag = (event) => {
    const held = gesture.current;
    if (!held || held.pad || event.pointerId !== held.pointerId) return;
    const dx = event.clientX - held.x;
    const dy = event.clientY - held.y;
    const distance = Math.hypot(dx, dy);
    const scale = distance > 22 ? 22 / distance : 1;
    const direction =
      distance < 13
        ? null
        : Math.abs(dx) >= Math.abs(dy)
          ? dx > 0
            ? "right"
            : "left"
          : dy > 0
            ? "down"
            : "up";
    setPosition({ x: dx * scale, y: dy * scale, direction });
    engage(direction, performance.now());
  };
  const release = (event) => {
    if (!gesture.current || event.pointerId !== gesture.current.pointerId)
      return;
    suppressClick.current = gesture.current.moved;
    stop();
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
  };
  const cancel = () => {
    suppressClick.current = true;
    stop();
  };
  const click = (direction, event) => {
    if (gesture.current) return;
    if (suppressClick.current && event.detail !== 0) {
      suppressClick.current = false;
      return;
    }
    suppressClick.current = false;
    if (direction) actions.current.onMove(direction);
    else actions.current.onConfirm();
  };
  const keyDown = (event) => {
    const direction = keys[event.key];
    if (
      !direction ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      disabled
    )
      return;
    event.preventDefault();
    event.stopPropagation();
    const now = performance.now();
    if (event.repeat && now < keyboardAt.current) return;
    keyboardAt.current = now + 130;
    const [x, y] = directions[direction];
    setPosition({ x, y, direction });
    actions.current.onMove(direction);
  };
  return (
    <div
      className="joystick-control"
      role="group"
      aria-label="Joystick arcade"
      onKeyDown={keyDown}
      onKeyUp={(event) => {
        if (keys[event.key]) {
          event.preventDefault();
          event.stopPropagation();
          setPosition({ x: 0, y: 0, direction: null });
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) stop();
      }}
      style={{ "--joy-x": `${position.x}px`, "--joy-y": `${position.y}px` }}
    >
      <span className="joystick-gate" aria-hidden="true" />
      {Object.entries(directions).map(([direction, [, , label, arrow]]) => (
        <button
          key={direction}
          className={`joystick-direction direction-${direction} ${position.direction === direction ? "is-held" : ""}`}
          aria-label={`Joystick : ${label.toLowerCase()}`}
          disabled={disabled}
          onPointerDown={(event) => start(event, direction)}
          onPointerUp={release}
          onPointerCancel={cancel}
          onLostPointerCapture={() => {
            if (gesture.current) cancel();
          }}
          onClick={(event) => click(direction, event)}
        >
          <span aria-hidden="true">{arrow}</span>
        </button>
      ))}
      <button
        className="joystick-lever"
        aria-label="Joystick : valider la sélection"
        aria-describedby={helpId}
        disabled={disabled}
        onPointerDown={(event) => start(event)}
        onPointerMove={drag}
        onPointerUp={release}
        onPointerCancel={cancel}
        onLostPointerCapture={() => {
          if (gesture.current) cancel();
        }}
        onClick={(event) => click(null, event)}
      >
        <span className="joystick-shaft" aria-hidden="true" />
        <span className="joystick-ball" aria-hidden="true" />
      </button>
      <span className="sr-only" id={helpId}>
        Déplacez le levier à la souris ou au doigt. Au clavier : flèches pour
        déplacer la sélection, Entrée ou Espace pour valider. Relâchez pour
        arrêter.
      </span>
    </div>
  );
}
