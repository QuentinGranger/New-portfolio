import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
const ArcadeContext = createContext(null);
function preference(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : value === "true";
  } catch {
    return fallback;
  }
}
export function ArcadeProvider({ children }) {
  const [sound, setSound] = useState(false);
  const [effects, setEffects] = useState(true);
  const [motion, setMotion] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [preferencesReady, setPreferencesReady] = useState(false);
  const audio = useRef(null);
  useEffect(() => {
    setSound(preference("qs-sound", false));
    setEffects(preference("qs-crt", true));
    setMotion(preference("qs-motion", true));
    setPreferencesReady(true);
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    query.addEventListener("change", update);
    update();
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!preferencesReady) return;
    try {
      localStorage.setItem("qs-sound", String(sound));
      localStorage.setItem("qs-crt", String(effects));
      localStorage.setItem("qs-motion", String(motion));
    } catch {
      /* Preferences are optional. */
    }
  }, [sound, effects, motion, preferencesReady]);
  useEffect(
    () => () => {
      audio.current?.close();
    },
    [],
  );
  const play = useCallback(
    (type = "move") => {
      if (!sound) return;
      try {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        if (!audio.current || audio.current.state === "closed")
          audio.current = new Audio();
        const ctx = audio.current;
        if (ctx.state === "suspended") ctx.resume().catch(() => {});
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        oscillator.type = "square";
        oscillator.frequency.setValueAtTime(
          type === "select" ? 660 : 330,
          ctx.currentTime,
        );
        oscillator.frequency.setValueAtTime(
          type === "select" ? 990 : 440,
          ctx.currentTime + 0.045,
        );
        gain.gain.setValueAtTime(0.025, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
        oscillator.connect(gain);
        gain.connect(ctx.destination);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.13);
        oscillator.onended = () => {
          oscillator.disconnect();
          gain.disconnect();
        };
      } catch {
        /* Navigation remains available without audio. */
      }
    },
    [sound],
  );
  return (
    <ArcadeContext.Provider
      value={{
        sound,
        toggleSound: () => setSound((v) => !v),
        effects,
        toggleEffects: () => setEffects((v) => !v),
        motionEnabled: motion && !reducedMotion,
        reducedMotion,
        toggleMotion: () => setMotion((v) => !v),
        play,
      }}
    >
      {children}
    </ArcadeContext.Provider>
  );
}
export const useArcade = () => useContext(ArcadeContext);
