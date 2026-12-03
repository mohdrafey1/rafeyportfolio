"use client";

import { useEffect, useState } from "react";

/**
 * Runs in <head> before the first paint. Plays the intro once per browser
 * session, never for people who prefer reduced motion, and never without JS
 * (the loader is hidden unless this script adds .intro-play).
 */
export const introScript = `(function(){try{var d=document.documentElement;var r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(!r&&!sessionStorage.getItem("rafey-intro")){d.classList.add("intro-play");sessionStorage.setItem("rafey-intro","1")}else{d.classList.add("intro-done")}}catch(e){d.classList.add("intro-done")}})();`;

/** --intro-ms (560) + the hero's last entrance (320 delay + 450) in globals.css, with margin. */
const INTRO_TOTAL_MS = 1500;

/**
 * The intro itself is pure CSS (see globals.css), so it starts at first
 * paint and does not wait for React. This component only removes it from
 * the page afterwards and switches <html> to .intro-done, so later visits to
 * the home page in the same session animate without the wait.
 */
export function IntroLoader() {
    const [done, setDone] = useState(false);

    useEffect(() => {
        const root = document.documentElement;
        // Not playing: the CSS keeps it hidden, nothing to do.
        if (!root.classList.contains("intro-play")) return;
        const t = window.setTimeout(() => {
            root.classList.replace("intro-play", "intro-done");
            setDone(true);
        }, INTRO_TOTAL_MS);
        return () => window.clearTimeout(t);
    }, []);

    if (done) return null;

    return (
        <div className="intro" aria-hidden="true">
            <div className="intro-stage">
                <div className="intro-grid">
                    {/* Lit corner to corner: delay index = row + column. */}
                    {[0, 1, 2, 1, 2, 3, 2, 3, 4].map((i, n) => (
                        <span
                            key={n}
                            className="intro-tile"
                            data-center={n === 4 ? "" : undefined}
                            style={{ "--i": i } as React.CSSProperties}
                        />
                    ))}
                </div>
                <div className="intro-bar" />
                <p className="intro-mark">rafey.space</p>
            </div>
        </div>
    );
}
