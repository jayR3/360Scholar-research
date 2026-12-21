"use client";

import { useEffect } from "react";

const TIDIO_SCRIPT_SRC = "https://code.tidio.co/4ozfuwqfjbg2cmxanpqtyx1rrtezxche.js";
const INTERACTION_EVENTS = ["pointerdown", "keydown", "scroll", "touchstart", "mousemove"] as const;
const IDLE_DELAY_MS = 4500;

/** Defers loading the Tidio chat widget until first user interaction or an idle timeout. */
export function TidioChat() {
  useEffect(() => {
    let loaded = false;
    let fallbackTimer: number | undefined;
    let idleId: number | undefined;

    const cleanup = () => {
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
      if (idleId !== undefined && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      for (const eventName of INTERACTION_EVENTS) {
        window.removeEventListener(eventName, triggerLoad);
      }
    };

    const injectScript = () => {
      if (loaded) return;
      loaded = true;
      cleanup();

      if (document.querySelector(`script[src="${TIDIO_SCRIPT_SRC}"]`)) return;

      const script = document.createElement("script");
      script.src = TIDIO_SCRIPT_SRC;
      script.async = true;
      document.body.appendChild(script);
    };

    function triggerLoad() {
      if (loaded) return;
      cleanup();
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(injectScript, { timeout: 1500 });
      } else {
        injectScript();
      }
    }

    for (const eventName of INTERACTION_EVENTS) {
      window.addEventListener(eventName, triggerLoad, { once: true, passive: true });
    }

    fallbackTimer = window.setTimeout(triggerLoad, IDLE_DELAY_MS);

    return cleanup;
  }, []);

  return null;
}
