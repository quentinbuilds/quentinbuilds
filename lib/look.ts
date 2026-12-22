/**
 * A look is one palette, one light and one display face for the whole site.
 * The scene is written in the colours of the first look, and `tone` moves every colour into the look that is on.
 */
type Hex = string;
export type SkyStop = {
  t: number; top: Hex; mid: Hex; low: Hex; cloud: Hex; glow: Hex; sun: Hex; sky: Hex; ground: Hex; rim: Hex;
  glowAmt: number; sunY: number; lamp: number; key: number; stars: number;
};
type Page = Record<"ink" | "navy" | "blue" | "cream" | "paper" | "orange" | "red" | "gold" | "deep", Hex>;
export type Look = {
  id: string; name: string; font: string;
  /** Colours of the pages. */
  page: Page;
  /** The same names in the scene, where they differ from the pages. */
  scene?: Partial<Page>;
  /** Light blue and very light blue of the first look. */
  soft: [Hex, Hex];
  sky: SkyStop[];
  /** Panel behind form fields, where the moved colour does not fit. */
  field?: Hex;
  /** Kilometre from which text is dark. */
  dawn: number;
  /** What the picture settles into behind text, up to km 1.6, 2.9, dawn, 4.8 and the end. */
  calm: [Hex, Hex, Hex, Hex, Hex];
  shade: { pale: Hex; disk: Hex; lamp: Hex; grassA: Hex; grassB: Hex; sand: Hex; tar: Hex; sea?: Hex; /** Spruces, where the dark green of the first look would swallow dark headlines. */ fir?: [Hex, Hex] };
};

const n = (glowAmt: number, sunY: number, lamp: number, key: number, stars: number) => ({ glowAmt, sunY, lamp, key, stars });

const bluehour: Look = {
  id: "bluehour", name: "Blue hour", font: "Anybody",
  page: { ink: "#061457", navy: "#0b1a5e", blue: "#1f52d6", cream: "#fff1d6", paper: "#fff8e8", orange: "#ff8a3d", red: "#ff5426", gold: "#ffc65c", deep: "#b8330b" },
  soft: ["#8fb4ff", "#c9d6fb"],
  sky: [
    { t: 0, top: "#061457", mid: "#1746c4", low: "#4f93f2", cloud: "#0d2f94", glow: "#ff8a3a", sun: "#ff8440", sky: "#3f69de", ground: "#0d1a5c", rim: "#ff9d55", ...n(0.85, -0.16, 1, 0.3, 1) },
    { t: 0.3, top: "#0a1f75", mid: "#2059d6", low: "#74a9f4", cloud: "#173f9f", glow: "#ff8636", sun: "#ff8440", sky: "#4a76e4", ground: "#122268", rim: "#ff9d55", ...n(1, -0.12, 1, 0.5, 0.6) },
    { t: 0.58, top: "#164a9e", mid: "#4d8fe2", low: "#ffc194", cloud: "#4a6fb0", glow: "#ff8230", sun: "#ff8a40", sky: "#7ea3ea", ground: "#20397c", rim: "#ffb06a", ...n(1.05, -0.07, 0.85, 0.8, 0.1) },
    { t: 0.8, top: "#3b86d2", mid: "#a8d0ec", low: "#ffcb8f", cloud: "#ffa872", glow: "#ff8f35", sun: "#ff9f4c", sky: "#b4c8ea", ground: "#4a5e94", rim: "#ffc485", ...n(1.05, -0.015, 0.4, 1.05, 0) },
    { t: 1, top: "#8bcdfb", mid: "#fff0cf", low: "#ffdc9c", cloud: "#fff6e2", glow: "#ffb44c", sun: "#ffcb86", sky: "#e6ecf4", ground: "#ad9c9e", rim: "#fff0cf", ...n(0.9, 0.075, 0, 1.35, 0) },
  ],
  dawn: 3.72,
  calm: ["#081a6b", "#0f348f", "#154596", "#dcedfa", "#fff1d3"],
  shade: { pale: "#ffe7bf", disk: "#fff7de", lamp: "#ffb661", grassA: "#406565", grassB: "#81946b", sand: "#b4a17b", tar: "#5f6374" },
};

/** The Swedish summer night that never gets dark: pine and jade, pink light, lemon. */
const midsummer: Look = {
  id: "midsummer", name: "Midsummer", font: "Bagel",
  page: { ink: "#042f2a", navy: "#05382f", blue: "#0b7558", cream: "#f0fbdc", paper: "#fbfff2", orange: "#ff94c6", red: "#f23a86", gold: "#f3ee62", deep: "#b3125a" },
  scene: { cream: "#fffdf0", gold: "#f6ec4a" },
  soft: ["#8fe3bd", "#cdf4de"],
  sky: [
    { t: 0, top: "#042c29", mid: "#0a6b54", low: "#4bbd91", cloud: "#07493e", glow: "#ff6fb0", sun: "#ff78b4", sky: "#74bfa4", ground: "#06352f", rim: "#ff9ecb", ...n(0.85, -0.16, 1, 0.3, 0.8) },
    { t: 0.3, top: "#07433b", mid: "#128a69", low: "#7fd6a6", cloud: "#0f6a55", glow: "#ff6aac", sun: "#ff78b4", sky: "#86c8ae", ground: "#0a463d", rim: "#ff9ecb", ...n(1, -0.12, 1, 0.5, 0.4) },
    { t: 0.58, top: "#14735e", mid: "#5cc39a", low: "#ffc4da", cloud: "#4aa287", glow: "#ff6ca8", sun: "#ff84b8", sky: "#a4dac2", ground: "#1b5f50", rim: "#ffb0d2", ...n(1.05, -0.07, 0.85, 0.8, 0.05) },
    { t: 0.8, top: "#52bd9c", mid: "#bdeed2", low: "#ffd2e0", cloud: "#ffa6ca", glow: "#ff86b6", sun: "#ff9cc2", sky: "#c0e8d4", ground: "#4c8d79", rim: "#ffc8de", ...n(1.05, -0.015, 0.4, 1.05, 0) },
    { t: 1, top: "#9be8c4", mid: "#fbffd8", low: "#ffdde6", cloud: "#fffef0", glow: "#ffb3cc", sun: "#ffd9dc", sky: "#eaf6e4", ground: "#9fb39c", rim: "#fdffe0", ...n(0.9, 0.075, 0, 1.3, 0) },
  ],
  dawn: 3.72,
  calm: ["#053c34", "#0a5745", "#0f6550", "#ddf8e6", "#fbffdc"],
  shade: { pale: "#ffe0ea", disk: "#ffffe6", lamp: "#ff9ccb", grassA: "#2f6a48", grassB: "#8fb552", sand: "#c9bb86", tar: "#4d6a62" },
};

/** A race day in August: red sky, and everything you can touch is cold water. */
const heat: Look = {
  id: "heat", name: "Heat", font: "Shrikhand",
  page: { ink: "#430615", navy: "#4b0719", blue: "#c4142f", cream: "#ffe9e3", paper: "#fff7f4", orange: "#6fdcea", red: "#0a8fb4", gold: "#b5f3f0", deep: "#a30f29" },
  scene: { cream: "#fffaf5", orange: "#5fd6e6", red: "#12a5c8" },
  soft: ["#ff9f94", "#ffd3c9"],
  sky: [
    { t: 0, top: "#5a0718", mid: "#c8152e", low: "#ff6a4c", cloud: "#8e0d22", glow: "#ffc278", sun: "#ffb070", sky: "#e59a92", ground: "#520a1c", rim: "#ffd0a0", ...n(0.85, -0.16, 1, 0.3, 0.8) },
    { t: 0.3, top: "#7d0a1f", mid: "#dc2a36", low: "#ff8562", cloud: "#a8142a", glow: "#ffc67c", sun: "#ffb070", sky: "#eba69c", ground: "#651225", rim: "#ffd0a0", ...n(1, -0.12, 1, 0.5, 0.4) },
    { t: 0.58, top: "#b81c34", mid: "#fb6a5a", low: "#ffd0a4", cloud: "#d9505a", glow: "#ffd088", sun: "#ffc080", sky: "#f2b8ac", ground: "#84293a", rim: "#ffe0b8", ...n(1.05, -0.07, 0.8, 0.8, 0) },
    { t: 0.8, top: "#f4857c", mid: "#ffc6b6", low: "#ffe0b4", cloud: "#fff0e2", glow: "#ffc47c", sun: "#ffd09a", sky: "#f8cdc4", ground: "#a85e62", rim: "#ffe8cc", ...n(1, -0.015, 0.3, 1.05, 0) },
    { t: 1, top: "#8fe2ea", mid: "#fff0e6", low: "#ffd3bc", cloud: "#fffaf4", glow: "#ffb896", sun: "#ffdcc0", sky: "#f4ecec", ground: "#b89a98", rim: "#fff4ea", ...n(0.9, 0.075, 0, 1.3, 0) },
  ],
  dawn: 3.72,
  calm: ["#5e0819", "#8a0f24", "#9c1630", "#ffe0d8", "#fff2ea"],
  shade: { pale: "#ffe2b8", disk: "#fff6e0", lamp: "#ffd08a", grassA: "#6b3a3c", grassB: "#b8834e", sand: "#e0b088", tar: "#6e4450" },
};

/** Starts in a yellow morning and runs into a clear blue noon. */
const noon: Look = {
  id: "noon", name: "Noon", font: "Gasoek",
  page: { ink: "#10248f", navy: "#10248c", blue: "#2347e0", cream: "#ffd62e", paper: "#fffdf2", orange: "#ff8466", red: "#e8341c", gold: "#ffd62e", deep: "#b3200c" },
  scene: { cream: "#fffaea", orange: "#ff6f4a", ink: "#10248c" },
  soft: ["#8fb8ff", "#dbe8ff"],
  sky: [
    { t: 0, top: "#ffb700", mid: "#ffcf33", low: "#fff0a6", cloud: "#fff1a8", glow: "#ff9a4a", sun: "#ffe9b0", sky: "#fff0cc", ground: "#d9a640", rim: "#fffbe0", ...n(0.8, 0.05, 0, 1.0, 0) },
    { t: 0.3, top: "#ffc31a", mid: "#ffd852", low: "#fff3b4", cloud: "#fff6c4", glow: "#ffa552", sun: "#ffeebc", sky: "#fff3d6", ground: "#dbb050", rim: "#fffbe0", ...n(0.75, 0.07, 0, 1.1, 0) },
    { t: 0.58, top: "#ffd550", mid: "#ffe68c", low: "#fff8d0", cloud: "#fffbe4", glow: "#ffb866", sun: "#fff2cc", sky: "#fff6e2", ground: "#d8bb78", rim: "#fffbe0", ...n(0.6, 0.09, 0, 1.15, 0) },
    { t: 0.8, top: "#9fd4f6", mid: "#ffeeb0", low: "#fffbe0", cloud: "#ffffff", glow: "#ffd07a", sun: "#fff6da", sky: "#f8f8f0", ground: "#c4bd9c", rim: "#ffffff", ...n(0.5, 0.11, 0, 1.2, 0) },
    { t: 1, top: "#4aa8ff", mid: "#bfe6ff", low: "#fffbe2", cloud: "#ffffff", glow: "#ffe08a", sun: "#fffaea", sky: "#f2f8ff", ground: "#b8c0b4", rim: "#ffffff", ...n(0.45, 0.13, 0, 1.25, 0) },
  ],
  dawn: -9,
  calm: ["#ffd23a", "#ffdf6c", "#ffe99a", "#fff6d6", "#eaf6ff"],
  shade: { pale: "#fff6cc", disk: "#ffffff", lamp: "#ffffff", grassA: "#7f9c3c", grassB: "#c8c24a", sand: "#f0d890", tar: "#5470c0", sea: "#0083f5", fir: ["#9dbb45", "#8aab3c"] },
};

/** Spring in Malmö: a pink sky all day, baby blue water, cherry red. */
const blossom: Look = {
  id: "blossom", name: "Blossom", font: "Abril",
  page: { ink: "#4a0824", navy: "#4d0a27", blue: "#b3164f", cream: "#ffc9dc", paper: "#fff6f8", orange: "#ff6a55", red: "#e0263f", gold: "#ffe58a", deep: "#a80f38" },
  scene: { cream: "#fff8f4", orange: "#ff5d4a", blue: "#d8306a" },
  soft: ["#ffa9c6", "#ffdce8"], field: "#ffdbe6",
  sky: [
    { t: 0, top: "#ff8fba", mid: "#ffabc9", low: "#ffd9e2", cloud: "#ffd3e1", glow: "#ff9a86", sun: "#ffe2dc", sky: "#ffeaf0", ground: "#d59aae", rim: "#fff4f2", ...n(0.7, 0.05, 0, 1.0, 0) },
    { t: 0.3, top: "#ff9cc2", mid: "#ffb8d1", low: "#ffe2e6", cloud: "#ffdee8", glow: "#ffa38c", sun: "#ffe6de", sky: "#ffeef3", ground: "#d8a2b4", rim: "#fff4f2", ...n(0.7, 0.07, 0, 1.1, 0) },
    { t: 0.58, top: "#ffaecd", mid: "#ffcadb", low: "#ffebe6", cloud: "#ffecf1", glow: "#ffb498", sun: "#ffece2", sky: "#fff2f4", ground: "#d9adb8", rim: "#fff8f4", ...n(0.6, 0.09, 0, 1.15, 0) },
    { t: 0.8, top: "#ffc3da", mid: "#ffdde6", low: "#fff2e6", cloud: "#ffffff", glow: "#ffc6a4", sun: "#fff0e6", sky: "#fff5f5", ground: "#d6b8bc", rim: "#ffffff", ...n(0.5, 0.11, 0, 1.2, 0) },
    { t: 1, top: "#a9d8f8", mid: "#ffe0ea", low: "#fff4e6", cloud: "#ffffff", glow: "#ffd2b0", sun: "#fff4ea", sky: "#f8f6fa", ground: "#ccbcc2", rim: "#ffffff", ...n(0.45, 0.13, 0, 1.25, 0) },
  ],
  dawn: -9,
  calm: ["#ffa6c6", "#ffb6d0", "#ffc6da", "#ffe4ec", "#ffeef2"],
  shade: { pale: "#fff0ea", disk: "#ffffff", lamp: "#ffffff", grassA: "#6fa57e", grassB: "#c3d992", sand: "#f6d9cc", tar: "#b47f98", sea: "#5fb2f2", fir: ["#ff86b0", "#f56d9d"] },
};

/** The first snow of the year, and a runner in hi-vis so that the cars can see them. */
const snow: Look = {
  id: "snow", name: "First snow", font: "Jersey",
  page: { ink: "#1f1148", navy: "#24134f", blue: "#5a2fd0", cream: "#dfe8f6", paper: "#ffffff", orange: "#d4ff3a", red: "#6a35f0", gold: "#d4ff3a", deep: "#5326c9" },
  scene: { cream: "#ffffff", red: "#7a48ff", orange: "#c6f52a" },
  soft: ["#b9a4ff", "#e6deff"], field: "#e9e3ff",
  sky: [
    { t: 0, top: "#b7c9e8", mid: "#d3def0", low: "#f4f3fb", cloud: "#eef2fb", glow: "#cdb8ff", sun: "#f4f0ff", sky: "#eef2fc", ground: "#a9b4d0", rim: "#ffffff", ...n(0.6, 0.05, 0, 1.0, 0) },
    { t: 0.3, top: "#bfd0ec", mid: "#dae4f3", low: "#f7f6fc", cloud: "#f4f6fc", glow: "#d3c0ff", sun: "#f6f2ff", sky: "#f1f4fc", ground: "#adb8d2", rim: "#ffffff", ...n(0.6, 0.07, 0, 1.1, 0) },
    { t: 0.58, top: "#c4d6f0", mid: "#e2eaf6", low: "#fbf9fd", cloud: "#ffffff", glow: "#dccbff", sun: "#faf6ff", sky: "#f5f7fd", ground: "#b4bed6", rim: "#ffffff", ...n(0.55, 0.09, 0, 1.15, 0) },
    { t: 0.8, top: "#bcd6f5", mid: "#e6eff9", low: "#fffdf8", cloud: "#ffffff", glow: "#e8dcff", sun: "#fffaf4", sky: "#f8fafd", ground: "#bcc6da", rim: "#ffffff", ...n(0.5, 0.11, 0, 1.2, 0) },
    { t: 1, top: "#a3cdf8", mid: "#e4f1fd", low: "#fffdf4", cloud: "#ffffff", glow: "#fff0d0", sun: "#fffbf0", sky: "#fafcff", ground: "#c2ccde", rim: "#ffffff", ...n(0.45, 0.13, 0, 1.25, 0) },
  ],
  dawn: -9,
  calm: ["#ccd9ee", "#d8e2f2", "#e2e9f5", "#edf2f9", "#f3f7fc"],
  shade: { pale: "#ffffff", disk: "#ffffff", lamp: "#ffffff", grassA: "#c3cfe4", grassB: "#ffffff", sand: "#eef2fa", tar: "#8c97b8", sea: "#6a8fd8", fir: ["#ffffff", "#d9e4f6"] },
};

/** The run home after a long night: a purple city that burns orange before the sun is up. */
const afterhours: Look = {
  id: "afterhours", name: "After hours", font: "Bungee",
  page: { ink: "#220733", navy: "#2a0a3f", blue: "#6d1d96", cream: "#ffe3c7", paper: "#fff6ea", orange: "#ffa02e", red: "#f0337d", gold: "#ffd84f", deep: "#a3155c" },
  scene: { cream: "#fff6e6", orange: "#ff9526" },
  soft: ["#d79bf2", "#f0d3fb"],
  sky: [
    { t: 0, top: "#1f0630", mid: "#5b1482", low: "#b8389c", cloud: "#3c0c5a", glow: "#ff8a26", sun: "#ff9440", sky: "#a470c0", ground: "#2a0b40", rim: "#ffb060", ...n(0.95, -0.16, 1, 0.3, 1) },
    { t: 0.3, top: "#2f0a48", mid: "#7a1f97", low: "#e0508c", cloud: "#541372", glow: "#ff8a26", sun: "#ff9440", sky: "#b47cc4", ground: "#38104f", rim: "#ffb060", ...n(1.05, -0.12, 1, 0.5, 0.6) },
    { t: 0.58, top: "#5a1a7c", mid: "#c23f97", low: "#ff9a62", cloud: "#8c3a94", glow: "#ff8f2a", sun: "#ff9c4c", sky: "#cf98c8", ground: "#54246a", rim: "#ffbe74", ...n(1.1, -0.07, 0.9, 0.8, 0.1) },
    { t: 0.8, top: "#c07ad0", mid: "#ffb0a8", low: "#ffcf80", cloud: "#ffb884", glow: "#ff9e38", sun: "#ffb060", sky: "#e4bcd0", ground: "#8a5a90", rim: "#ffd498", ...n(1.05, -0.015, 0.4, 1.05, 0) },
    { t: 1, top: "#d9b4f4", mid: "#ffe6cc", low: "#ffd38a", cloud: "#fff4e4", glow: "#ffb84c", sun: "#ffd694", sky: "#f2e6ee", ground: "#b398ac", rim: "#fff2d8", ...n(0.9, 0.075, 0, 1.3, 0) },
  ],
  dawn: 3.72,
  calm: ["#270839", "#45115f", "#5e1a78", "#ffdcd0", "#ffecd4"],
  shade: { pale: "#ffd6a0", disk: "#fff0c4", lamp: "#ffb648", grassA: "#5a3a6a", grassB: "#a8747c", sand: "#d8a088", tar: "#5c4668" },
};

/** A record sleeve from 1974: chocolate, burnt orange and mustard. */
const vinyl: Look = {
  id: "vinyl", name: "Vinyl", font: "Caprasimo",
  page: { ink: "#2f1409", navy: "#3b1a0c", blue: "#9c3d0e", cream: "#ffe6b8", paper: "#fff7e4", orange: "#f4b32c", red: "#0f8a80", gold: "#f8d468", deep: "#94370a" },
  scene: { cream: "#fff8e6", orange: "#f2a81e", red: "#17988c" },
  soft: ["#e9ac74", "#f8d9b0"],
  sky: [
    { t: 0, top: "#331508", mid: "#8a3a10", low: "#dd7a22", cloud: "#5a240c", glow: "#ffcf50", sun: "#ffc050", sky: "#c99a70", ground: "#3a1a0c", rim: "#ffd888", ...n(0.95, -0.16, 1, 0.3, 0.7) },
    { t: 0.3, top: "#4c1f0a", mid: "#a94a12", low: "#eb9030", cloud: "#73300e", glow: "#ffd258", sun: "#ffc050", sky: "#d2a478", ground: "#4a2210", rim: "#ffd888", ...n(1.05, -0.12, 1, 0.5, 0.35) },
    { t: 0.58, top: "#8a3c10", mid: "#dc7c22", low: "#ffc75c", cloud: "#b45c1c", glow: "#ffda68", sun: "#ffcc64", sky: "#deb68a", ground: "#6a381a", rim: "#ffe2a0", ...n(1.05, -0.07, 0.85, 0.8, 0) },
    { t: 0.8, top: "#e79a3c", mid: "#ffcc70", low: "#ffe6a4", cloud: "#fff0c8", glow: "#ffdc74", sun: "#ffdc90", sky: "#ecd2a8", ground: "#9a6c44", rim: "#ffeec0", ...n(1, -0.015, 0.35, 1.05, 0) },
    { t: 1, top: "#8ccdc0", mid: "#fff0c4", low: "#ffd97c", cloud: "#fffae8", glow: "#ffd060", sun: "#ffe6ac", sky: "#f2ecdc", ground: "#b09a78", rim: "#fff6da", ...n(0.9, 0.075, 0, 1.3, 0) },
  ],
  dawn: 3.72,
  calm: ["#3a190a", "#5c290d", "#743410", "#ffe2a6", "#fff0cc"],
  shade: { pale: "#ffe6a8", disk: "#fff6d8", lamp: "#ffd060", grassA: "#5c4a22", grassB: "#a89440", sand: "#dcb478", tar: "#6a5244" },
};

export const LOOKS = { bluehour, midsummer, heat, noon, blossom, snow, afterhours, vinyl } as const;
export type LookId = keyof typeof LOOKS;
export let look: Look = LOOKS[process.env.NEXT_PUBLIC_LOOK as LookId] ?? bluehour;
export function setLook(id: LookId) { look = LOOKS[id]; }

// ---------------------------------------------------------------- moving colours from the first look to another

type V = [number, number, number];
const lin = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const gam = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);
const rgb = (h: Hex): V => [1, 3, 5].map((i) => lin(parseInt(h.length === 4 ? h[(i + 1) / 2].repeat(2) : h.slice(i, i + 2), 16) / 255)) as V;
function lab(h: Hex): V {
  const [r, g, b] = rgb(h);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function hex([L, a, b]: V): Hex {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return "#" + [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]
    .map((v) => Math.round(255 * gam(Math.min(1, Math.max(0, v)))).toString(16).padStart(2, "0")).join("");
}

/** Skin, bark and the little console's green screen keep their own colour in every look. */
const FIXED = ["#e2a67f", "#c98e6c", "#d9a07c", "#ffdcae", "#6b3a2a", "#133a12", "#2f6b2c", "#8fb61b", "#cfe65a", "#ffffff"];
const cache = new Map<string, Hex>();
let pairs: { id: string; list: [V, V][] } = { id: "", list: [] };

/** The colour that `h`, a colour of the first look, becomes in the look that is on. */
export function tone(h: Hex): Hex {
  if (look === bluehour || h[0] !== "#") return h;
  const key = look.id + h, hit = cache.get(key);
  if (hit) return hit;
  if (pairs.id !== look.id) {
    const to = { ...look.page, ...look.scene }, from = bluehour.page;
    pairs = { id: look.id, list: [
      ...(Object.keys(from) as (keyof Page)[]).map((k) => [lab(from[k]), lab(to[k])] as [V, V]),
      [lab("#2b5be0"), lab(to.blue)], ...bluehour.soft.map((s, i) => [lab(s), lab(look.soft[i])] as [V, V]),
      ...(look.shade.fir ? [[lab("#1f5350"), lab(look.shade.fir[0])], [lab("#194448"), lab(look.shade.fir[1])]] as [V, V][] : []),
      ...FIXED.map((f) => [lab(f), lab(f)] as [V, V]),
    ] };
  }
  const c = lab(h), out: V = [...c];
  let sum = 0; const d: V = [0, 0, 0];
  for (const [a, b] of pairs.list) {
    const w = 1 / ((c[0] - a[0]) ** 2 * 0.6 + (c[1] - a[1]) ** 2 * 3 + (c[2] - a[2]) ** 2 * 3 + 1e-6) ** 2;
    sum += w; for (let i = 0; i < 3; i++) d[i] += w * (b[i] - a[i]);
  }
  for (let i = 0; i < 3; i++) out[i] += d[i] / sum;
  const r = hex(out);
  cache.set(key, r);
  return r;
}

/** The style variables of a look. */
export function lookVars(l: Look = look): Record<string, string> {
  const keep = look; look = l;
  const p = l.page, v = {
    ...Object.fromEntries(Object.entries(p).map(([k, c]) => [`--${k}`, c])),
    "--on-blue": tone("#fff6e6"), "--soft-ink": tone("#b3c6fa"), "--soft-blue": tone("#dbe5ff"), "--soft-light": tone("#44528f"), "--soft-day": tone("#2c3f86"), "--soft-orange": tone("#2a2154"),
    "--bar-alt": tone("#86a8ff"), "--field": l.field ?? tone("#ffe4b5"), "--sky-0": l.sky[0].top, "--sky-1": l.sky[0].mid, "--sky-2": l.sky[0].low, "--sky-3": l.sky[0].glow, "--display": `${l.font}, "Arial Black", sans-serif`, ...(l === bluehour ? {} : { "--display-s": `"${l.font} S", "Arial Black", sans-serif` }),
  };
  look = keep;
  return v;
}
