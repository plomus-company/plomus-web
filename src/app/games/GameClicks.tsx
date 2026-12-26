"use client";

import { useEffect } from "react";
import { recordGameClick } from "../../lib/firebaseAnalytics";

const destinations = new Map([
  ["https://games.plomus.com/skybreak/", "skybreak"],
  ["https://games.plomus.com/pawloaf-pop/", "pawloaf-pop"],
  ["https://puzzle-universe.plomus.com/", "puzzle-universe"],
]);

// A catalog click is never counted as a game arrival or a first move.
export function GameClicks() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!event.isTrusted || event.defaultPrevented || navigator.webdriver ||
          navigator.doNotTrack === "1" || !(event.target instanceof Element) ||
          (event.type === "auxclick" && event.button !== 1) ||
          location.hostname !== "www.plomus.com" || new URLSearchParams(location.search).has("plomus_qa")) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.search !== "?ref=plomus") return;
      const game = destinations.get(link.origin + link.pathname);
      if (game) {
        try { recordGameClick(game); } catch { /* preserve navigation */ }
      }
    }
    document.addEventListener("click", onClick);
    document.addEventListener("auxclick", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("auxclick", onClick);
    };
  }, []);
  return null;
}
