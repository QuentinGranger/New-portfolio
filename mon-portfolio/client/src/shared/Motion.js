import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useArcade } from "./ArcadeContext";

const easing = "cubic-bezier(0.22, 1, 0.36, 1)";

// Animate visible content once; content is never hidden while waiting for JS.
export function RouteMotion({ children }) {
  const root = useRef(null);
  const { motionEnabled } = useArcade();
  useEffect(() => {
    if (
      !motionEnabled ||
      !window.IntersectionObserver ||
      !Element.prototype.animate
    )
      return;
    const animations = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          observer.unobserve(target);
          const animation = target.animate(
            [
              { opacity: 0, transform: "translateY(18px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 460,
              delay: Number(target.dataset.motionDelay || 0),
              easing,
              fill: "backwards",
            },
          );
          animations.add(animation);
          animation.finished
            .then(() => animations.delete(animation))
            .catch(() => {});
        });
      },
      { threshold: 0.08 },
    );
    root.current
      .querySelectorAll("[data-reveal]")
      .forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [motionEnabled]);
  return (
    <div ref={root} className="route-motion">
      <span className="level-signal" aria-hidden="true" />
      {children}
    </div>
  );
}

export function ScreenIgnition() {
  const { motionEnabled } = useArcade();
  const [active, setActive] = useState(false);
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    try {
      setActive(sessionStorage.getItem("qs-screen-started") !== "1");
      sessionStorage.setItem("qs-screen-started", "1");
    } catch {
      /* Optional. */
    }
  }, []);
  if (!active || !motionEnabled) return null;
  return (
    <span
      className="screen-ignition"
      aria-hidden="true"
      onAnimationEnd={() => setActive(false)}
    />
  );
}

// FLIP: keep surviving projects visually connected when the filter changes.
export function useGridMotion(root, filter) {
  const { motionEnabled } = useArcade();
  const positions = useRef(new Map());
  const running = useRef(new Set());
  const capture = useCallback(() => {
    positions.current = new Map(
      [...root.current.querySelectorAll("[data-project-id]")].map((element) => [
        element.dataset.projectId,
        element.getBoundingClientRect(),
      ]),
    );
    running.current.forEach((animation) => animation.cancel());
    running.current.clear();
  }, [root]);
  useLayoutEffect(() => {
    const animations = running.current;
    if (!motionEnabled || !Element.prototype.animate) {
      positions.current.clear();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      return;
    }
    const observer = window.IntersectionObserver
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach(({ target, isIntersecting }) => {
              if (!isIntersecting) return;
              observer.unobserve(target);
              reveal(target, Number(target.dataset.motionDelay || 0));
            });
          },
          { threshold: 0.06 },
        )
      : null;
    function track(element, frames, options) {
      const animation = element.animate(frames, options);
      animations.add(animation);
      animation.finished
        .then(() => animations.delete(animation))
        .catch(() => {});
    }
    function reveal(element, delay) {
      track(
        element,
        [
          { opacity: 0, transform: "translateY(16px) scale(.985)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 390, delay, easing, fill: "backwards" },
      );
    }
    root.current
      .querySelectorAll("[data-project-id]")
      .forEach((element, index) => {
        const previous = positions.current.get(element.dataset.projectId);
        const current = element.getBoundingClientRect();
        if (previous) {
          const x = previous.left - current.left;
          const y = previous.top - current.top;
          if (Math.abs(x) + Math.abs(y) > 1)
            track(
              element,
              [
                { transform: `translate(${x}px, ${y}px)` },
                { transform: "none" },
              ],
              { duration: 420, easing },
            );
        } else if (observer) {
          element.dataset.motionDelay = String(Math.min((index % 3) * 45, 90));
          observer.observe(element);
        } else reveal(element, 0);
      });
    positions.current.clear();
    return () => {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };
  }, [root, filter, motionEnabled]);
  return capture;
}
