import { CanvasTexture, NearestFilter, Vector3 } from "three";

/** The characters the world is drawn with. */
/** Even tones use this ramp, light to heavy. Everything after it is picked by shape. */
export const RAMP = " .:-+=xo*%#&@";
export const GLYPHS = RAMP + "'`,~\"^;/\|!<>vczsLJT7YX0M8";

/** Draws the character sheet at the exact pixel size of a cell and measures the shape of each glyph. */
export function atlas(w: number, h: number) {
  const n = GLYPHS.length, c = document.createElement("canvas");
  c.width = w * n; c.height = h;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.fillStyle = "#000"; g.fillRect(0, 0, c.width, h);
  g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `700 ${Math.round(h * 0.86)}px ui-monospace, "SF Mono", Menlo, Consolas, "DejaVu Sans Mono", monospace`;
  [...GLYPHS].forEach((ch, i) => { g.save(); g.beginPath(); g.rect(i * w, 0, w, h); g.clip(); g.fillText(ch, (i + 0.5) * w, h * 0.54); g.restore(); });
  const px = g.getImageData(0, 0, c.width, h).data;
  const shapes: number[][] = [];
  let max = 0;
  for (let i = 0; i < n; i++) {
    const s: number[] = [];
    for (let x = 0; x < 2; x++) for (let y = 0; y < 3; y++) {
      let sum = 0, q = 0;
      for (let yy = Math.floor((y * h) / 3); yy < Math.floor(((y + 1) * h) / 3); yy++)
        for (let xx = Math.floor((x * w) / 2); xx < Math.floor(((x + 1) * w) / 2); xx++) { sum += px[(yy * c.width + i * w + xx) * 4]; q++; }
      s.push(sum / q / 255); max = Math.max(max, sum / q / 255);
    }
    shapes.push(s);
  }
  const vec = shapes.flatMap((s) => { const k = s.map((v) => Math.min(1, v / (max * 0.86))); return [new Vector3(k[0], k[1], k[2]), new Vector3(k[3], k[4], k[5])]; });
  const tex = new CanvasTexture(c);
  tex.minFilter = tex.magFilter = NearestFilter; tex.generateMipmaps = false;
  return { tex, vec };
}
