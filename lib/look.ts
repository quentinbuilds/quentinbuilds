/**
 * Light and colour of the run: a purple night that burns orange before the sun is up.
 * The colours of the pages are at the top of app/globals.css.
 */

/** Glow, height of the sun, street lamps, strength of the sun, stars. */
const n = (glowAmt: number, sunY: number, lamp: number, key: number, stars: number) => ({ glowAmt, sunY, lamp, key, stars });

export const look = {
  /** Display face, also used for lettering inside the scene. */
  font: "Caprasimo",
  /** From the start (t 0) to the finish (t 1). */
  sky: [
    { t: 0, top: "#1f0630", mid: "#5b1482", low: "#b8389c", cloud: "#3c0c5a", glow: "#ff8a26", sun: "#ff9440", sky: "#a470c0", ground: "#2a0b40", rim: "#ffb060", ...n(0.95, -0.16, 1, 0.3, 1) },
    { t: 0.3, top: "#2f0a48", mid: "#7a1f97", low: "#e0508c", cloud: "#541372", glow: "#ff8a26", sun: "#ff9440", sky: "#b47cc4", ground: "#38104f", rim: "#ffb060", ...n(1.05, -0.12, 1, 0.5, 0.6) },
    { t: 0.58, top: "#5a1a7c", mid: "#c23f97", low: "#ff9a62", cloud: "#8c3a94", glow: "#ff8f2a", sun: "#ff9c4c", sky: "#cf98c8", ground: "#54246a", rim: "#ffbe74", ...n(1.1, -0.07, 0.9, 0.8, 0.1) },
    { t: 0.8, top: "#c07ad0", mid: "#ffb0a8", low: "#ffcf80", cloud: "#ffb884", glow: "#ff9e38", sun: "#ffb060", sky: "#e4bcd0", ground: "#8a5a90", rim: "#ffd498", ...n(1.05, -0.015, 0.4, 1.05, 0) },
    { t: 1, top: "#d9b4f4", mid: "#ffe6cc", low: "#ffd38a", cloud: "#fff4e4", glow: "#ffb84c", sun: "#ffd694", sky: "#f2e6ee", ground: "#b398ac", rim: "#fff2d8", ...n(0.9, 0.075, 0, 1.3, 0) },
  ],
  /** Kilometre from which text is dark. */
  dawn: 3.72,
  /** What the picture settles into behind text, up to km 1.6, 2.9, dawn, 4.8 and the end. */
  calm: ["#270839", "#45115f", "#5e1a78", "#ffdcd0", "#ffecd4"],
  shade: { pale: "#ffd6a0", disk: "#fff0c4", lamp: "#ffb648", grassA: "#5a3a6a", grassB: "#a8747c", sand: "#d8a088", tar: "#5c4668" },
};
