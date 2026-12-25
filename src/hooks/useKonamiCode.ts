import { useEffect, useState } from "react";

const KONAMI_CODE = "ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight,KeyB,KeyA";

/** True for five seconds after the Konami code is typed. */
export const useKonamiCode = () => {
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    let keys: string[] = [];
    let timer: ReturnType<typeof setTimeout>;

    const onKeyDown = (event: KeyboardEvent) => {
      keys = [...keys, event.code].slice(-10);
      if (keys.join(",") !== KONAMI_CODE) return;
      setTriggered(true);
      timer = setTimeout(() => setTriggered(false), 5000);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearTimeout(timer);
    };
  }, []);

  return triggered;
};
