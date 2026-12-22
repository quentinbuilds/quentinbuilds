import {
  BoxGeometry, BufferAttribute, BufferGeometry, Color, LinearFilter, LinearMipmapLinearFilter, Mesh, MeshBasicMaterial, NearestFilter, OrthographicCamera, PerspectiveCamera,
  Scene, ShaderMaterial, Vector2, Vector4, WebGLRenderer, WebGLRenderTarget, type Texture,
} from "three";
import { atlas, GLYPHS, RAMP } from "./glyphs";
import { Runners, type Crew } from "./runner";
import { KM, Landscape, STOPS } from "./scene";
import { matchFrag, paintFrag, quadVert } from "./shaders";
import { lightAt } from "./time";
import { look, tone } from "../look";

type Shot = { km: number; x: number; y: number; z: number; lx: number; ly: number; lz: number; fov: number };
const shot = (km: number, x: number, y: number, z: number, lx: number, ly: number, lz: number, fov: number): Shot => ({ km, x, y, z, lx, ly, lz, fov });

/** Camera positions along the route, relative to the runner. Wide screens first, phones second. */
const WIDE: Shot[] = [
  shot(STOPS.start, 0.3, 1.35, 6.4, -0.1, 1.02, 0, 31),
  shot(0.45, -2.4, 2.2, 9, 1.6, 1.6, -2, 34),
  shot(STOPS.viralense, -1.2, 2.6, 13.4, 1.0, 3.9, -4, 38),
  shot(1.5, 4.6, 1.2, 7.5, 1.2, 1.3, 0, 34),
  shot(STOPS.paradeq, -3.2, 3.4, 15.2, -0.9, 3.9, -5, 38),
  shot(STOPS.water, -2.6, 1.7, 9.6, -0.4, 1.9, -2, 36),
  shot(2.9, 5.2, 1.0, 6.5, 1.2, 1.25, 0, 36),
  shot(STOPS.kilometer, -1.5, 3.0, 15, 0.2, 4.3, -3, 38),
  shot(3.7, -4.6, 1.3, 8, 1.2, 1.6, -1, 36),
  shot(STOPS.hackathons, -1.0, 3.0, 15.4, 0.8, 4.4, -4, 38),
  shot(STOPS.hintora, 0.6, 2.8, 15.5, 2.8, 4.2, -5, 38),
  shot(4.95, 4.4, 1.0, 8.5, 1.2, 1.7, -1, 38),
  shot(STOPS.finish, -6.6, 2.2, 13, 0.1, 3.6, -3, 42),
];
const TALL: Shot[] = [
  shot(STOPS.start, 0.35, 1.3, 7.7, 0.05, 1.28, 0, 38),
  shot(0.45, -2, 2, 10, 1, 3.0, -2, 42),
  shot(STOPS.viralense, 3.6, 2.6, 19.5, 4.0, 9.2, -4, 46),
  shot(1.5, 3, 1.4, 10, 0.8, 2.6, 0, 42),
  shot(STOPS.paradeq, 3.4, 2.6, 22, 3.9, 8.0, -5, 46),
  shot(STOPS.water, 1.4, 1.8, 14.5, 1.7, 4.4, -2, 42),
  shot(2.9, 3, 1.2, 9, 0.6, 2.4, 0, 42),
  shot(STOPS.kilometer, 1.2, 2.6, 18, 1.6, 6.0, -3, 44),
  shot(3.7, -3, 1.6, 10, 0.8, 2.8, -1, 42),
  shot(STOPS.hackathons, 4.2, 2.6, 21, 4.8, 9.0, -4, 46),
  shot(STOPS.hintora, 3.4, 1.8, 21, 3.7, 7.8, -5, 46),
  shot(4.95, 2.6, 1.2, 11, 0.8, 3.0, -1, 44),
  shot(STOPS.finish, -9.5, 2.2, 15.5, 5.2, 7.4, -3, 48),
];

function shotAt(list: Shot[], km: number): Shot {
  let i = 0;
  while (i < list.length - 2 && list[i + 1].km < km) i++;
  const a = list[i], b = list[i + 1];
  let u = Math.min(1, Math.max(0, (km - a.km) / (b.km - a.km)));
  u = u * u * (3 - 2 * u);
  const m = (k: keyof Shot) => a[k] + (b[k] - a[k]) * u;
  return { km, x: m("x"), y: m("y"), z: m("z"), lx: m("lx"), ly: m("ly"), lz: m("lz"), fov: m("fov") };
}

const CREW: Crew = [
  { x: 0, z: 0, s: 1, o: 0, shirt: "#fff1d6", bag: "#ff7a2c" },
  { x: -1.5, z: -0.8, s: 1.02, o: 0.31, shirt: "#ff5426", bag: "#0b1a5e" },
  { x: -2.5, z: 0.35, s: 0.95, o: 0.62, shirt: "#8fb4ff", bag: "#ffc65c" },
  { x: -3.6, z: -0.6, s: 1.04, o: 0.12, shirt: "#ffc65c", bag: "#2b5be0" },
  { x: 1.5, z: -0.95, s: 0.97, o: 0.77, shirt: "#2b5be0", bag: "#fff1d6" },
  { x: -4.6, z: 0.5, s: 0.99, o: 0.45, shirt: "#fff1d6", bag: "#ff5426" },
  { x: 2.7, z: -0.45, s: 1.0, o: 0.2, shirt: "#ff8a3d", bag: "#0b1a5e" },
  { x: -5.7, z: -0.4, s: 1.03, o: 0.9, shirt: "#0b1a5e", bag: "#ff8a3d" },
  { x: -6.6, z: 0.3, s: 0.96, o: 0.55, shirt: "#8fb4ff", bag: "#ff5426" },
  { x: 3.8, z: -0.9, s: 0.94, o: 0.05, shirt: "#fff1d6", bag: "#ffc65c" },
  { x: -7.8, z: -0.7, s: 1.0, o: 0.38, shirt: "#ff5426", bag: "#fff1d6" },
  { x: -8.8, z: 0.2, s: 1.02, o: 0.7, shirt: "#ffc65c", bag: "#0b1a5e" },
];

export type Calm = { x: number; y: number; w: number; h: number; amount: number; color: string };
export type Frame = { km: number; speed: number };
type Options = { back: HTMLCanvasElement; front: HTMLCanvasElement; reduced: boolean; onFrame?: (f: Frame) => void };

export class World {
  private r: WebGLRenderer; private rf: WebGLRenderer;
  private runners = new Runners(CREW);
  private land = new Landscape(this.runners.feet);
  private front = new Scene();
  private cam = new PerspectiveCamera(35, 1, 0.1, 2000);
  private flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private tri = new BufferGeometry();
  private world!: WebGLRenderTarget; private cells!: WebGLRenderTarget;
  private match?: ShaderMaterial; private paint?: ShaderMaterial;
  private quad: Mesh; private quadScene = new Scene();
  private atlasTex?: Texture;
  private w = 1; private h = 1;
  private target = 0; private km = 0; private phase = 0; private run = 0; private lastX = 0;
  private t0 = performance.now(); private last = this.t0; private raf = 0;
  private lens = 0; private lensTo = 0; private mouse = new Vector2(0.5, 0.5);
  private drift = KM * 0.6;
  private calm: Calm = { x: 0.5, y: 0.5, w: 0.3, h: 0.3, amount: 0, color: "#0b1f78" };
  private calmNow = new Vector4(0.5, 0.5, 0.3, 0.3); private calmCol = new Color("#0b1f78"); private calmAmt = 0;
  private introAt = -1;
  running = false;
  /** Set to frame a still picture by hand. */
  shotOverride: Partial<Shot> | null = null;

  constructor(private o: Options) {
    this.r = new WebGLRenderer({ canvas: o.back, antialias: false, alpha: false, powerPreference: "high-performance", stencil: false });
    this.rf = new WebGLRenderer({ canvas: o.front, antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance", stencil: false });
    // shaders write display values themselves
    this.r.outputColorSpace = "srgb-linear" as never; this.rf.outputColorSpace = "srgb-linear" as never;
    this.r.autoClear = true; this.rf.setClearColor(0, 0);
    this.front.add(this.runners.mesh);
    // Posts on the near side of the road only write depth here, so runners pass behind them.
    for (const [x, z, h] of [[STOPS.kilometer * KM + 9, 2.6, 6.8], [STOPS.finish * KM + 7, 2.8, 8]]) {
      const post = new Mesh(new BoxGeometry(0.9, h, 0.9), new MeshBasicMaterial({ colorWrite: false }));
      post.position.set(x, h / 2, z); post.renderOrder = -1; this.front.add(post);
    }
    this.tri.setAttribute("position", new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    this.quad = new Mesh(this.tri); this.quad.frustumCulled = false; this.quadScene.add(this.quad);
    this.resize();
  }

  resize() {
    const box = this.o.back.getBoundingClientRect();
    const w = Math.max(1, Math.round(box.width)), h = Math.max(1, Math.round(box.height));
    if (w === this.w && h === this.h && this.world) return;
    this.w = w; this.h = h;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.r.setPixelRatio(dpr); this.r.setSize(w, h, false);
    this.rf.setPixelRatio(dpr); this.rf.setSize(w, h, false);
    // characters are a little smaller on phones, so the picture keeps its detail
    const cw = Math.round((w < 700 ? 5.5 : w > 1700 ? 8 : 7) * dpr), ch = Math.round((w < 700 ? 9.5 : w > 1700 ? 14 : 12) * dpr);
    const cols = Math.ceil((w * dpr) / cw), rows = Math.ceil((h * dpr) / ch);
    this.world?.dispose(); this.cells?.dispose(); this.atlasTex?.dispose(); this.match?.dispose(); this.paint?.dispose();
    this.world = new WebGLRenderTarget(cols * 4, rows * 6, { minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, generateMipmaps: true });
    this.cells = new WebGLRenderTarget(cols, rows, { minFilter: NearestFilter, magFilter: NearestFilter, depthBuffer: false });
    const { tex, vec } = atlas(cw, ch);
    this.atlasTex = tex;
    const grid = new Vector2(cols, rows);
    this.match = new ShaderMaterial({ vertexShader: quadVert, fragmentShader: matchFrag(GLYPHS.length, RAMP.length), depthTest: false, uniforms: { uWorld: { value: this.world.texture }, uGrid: { value: grid }, uShape: { value: vec } } });
    this.paint = new ShaderMaterial({
      vertexShader: quadVert, fragmentShader: paintFrag(GLYPHS.length), depthTest: false,
      uniforms: {
        uWorld: { value: this.world.texture }, uCells: { value: this.cells.texture }, uAtlas: { value: tex }, uGrid: { value: grid },
        uPx: { value: new Vector2(cw, ch) }, uOrigin: { value: new Vector2() }, uTime: { value: 0 }, uIntro: { value: 1 }, uLens: { value: 0 }, uFlat: { value: 0 },
        uAspect: { value: w / h }, uMouse: { value: this.mouse }, uCalm: { value: this.calmNow }, uCalmCol: { value: new Vector4() }, uIntroA: { value: srgb(look.sky[0].mid) }, uIntroB: { value: srgb(tone("#ff8a3d")) },
      },
    });
    // The grid can hang over the canvas edge by part of a cell; scale the quad so cells stay pixel exact.
    const sx = (cols * cw) / (w * dpr), sy = (rows * ch) / (h * dpr);
    this.tri.setAttribute("position", new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    this.gridScale.set(sx, sy);
    this.cam.aspect = (cols * cw) / (rows * ch);
    if (!this.running) this.frame(performance.now());
  }
  private gridScale = new Vector2(1, 1);

  /** Where on the route we are, in kilometres. */
  go(km: number, jump = false) {
    this.target = km;
    if (jump) { this.km = km; this.lastX = km * KM; this.drift = this.o.reduced ? 0 : km > 0.1 ? 14 : KM * 0.6; }
    if (this.o.reduced && !this.running) { cancelAnimationFrame(this.raf); this.raf = requestAnimationFrame((n) => this.frame(n)); }
  }
  pointer(x: number, y: number, on: boolean) { this.mouse.set(x, 1 - y); this.lensTo = on ? 0.105 : 0; }
  setCalm(c: Calm, jump = false) { this.calm = c; if (jump) { this.calmNow.set(c.x, 1 - c.y, c.w, c.h); this.calmAmt = c.amount; this.calmCol.set(c.color); } }
  intro() { this.introAt = performance.now(); }
  where() { return this.km; }

  start() { if (this.running) return; if (this.o.reduced) { this.frame(performance.now()); return; } this.running = true; this.last = performance.now(); const loop = (n: number) => { if (!this.running) return; this.raf = requestAnimationFrame(loop); this.frame(n); }; this.raf = requestAnimationFrame(loop); }
  stop() { this.running = false; cancelAnimationFrame(this.raf); }

  frame(now: number) {
    const dt = Math.min(0.05, Math.max(0, (now - this.last) / 1000)); this.last = now;
    const t = this.o.reduced ? 1.4 : Math.max(0, now - this.t0) / 1000;
    const k = this.o.reduced ? 1 : 1 - Math.exp(-dt * 5.5);
    this.km += (this.target - this.km) * k;
    // On the start line he keeps running over a stretch that repeats; once you scroll, he runs out of the loop.
    const before = this.drift, atStart = this.target < 0.03 && this.km < 0.1 && !this.o.reduced;
    if (atStart) this.drift -= 3.3 * dt; else if (this.drift > 0) this.drift = Math.max(0, this.drift - Math.max(9, this.drift * 2.6) * dt);
    const ahead = before - this.drift;
    if (this.drift < 0) this.drift += KM;
    const base = this.km * KM, x = base - this.drift, dx = base - this.lastX + ahead; this.lastX = base;
    const v = dt > 0 ? Math.abs(dx) / dt : 0; // units per second
    // Strides follow the ground covered, but the legs never spin faster than a sprinter's.
    const want = Math.min(1, v / 3);
    this.run += (want - this.run) * (1 - Math.exp(-dt * 7));
    const cadence = 1.12 + Math.min(1, v / 26) * 0.75;
    if (!this.o.reduced) this.phase += dt * cadence * (dx < -0.001 ? -1 : 1);
    const run = this.o.reduced ? 1 : this.run;
    const p = Math.min(1, Math.max(0, this.km / STOPS.finish));
    lightAt(p, this.land.light);

    // the crew joins around kilometre 3 and runs with him to the finish
    const pack = Math.min(1, Math.max(0, (this.km - 2.72) / 0.42));
    const wide = shotAt(WIDE, this.km), tall = shotAt(TALL, this.km);
    const q = Math.min(1, Math.max(0, (1.35 - this.w / this.h) / 0.65));
    const s = (key: keyof Shot) => this.shotOverride?.[key] ?? wide[key] + (tall[key] - wide[key]) * q;
    this.cam.fov = s("fov");
    const drift = this.o.reduced ? 0 : 1;
    this.cam.position.set(x + s("x") + Math.sin(t * 0.31) * 0.07 * drift, s("y") + Math.sin(t * 0.43) * 0.04 * drift, s("z"));
    this.cam.lookAt(x + s("lx"), s("ly"), s("lz"));
    this.cam.updateProjectionMatrix(); this.cam.updateMatrixWorld();

    const L = this.land.light, U = this.runners.uniforms;
    this.land.update(t, this.cam, this.drift);
    U.uSunDir.value.copy(L.dir); U.uSunCol.value.copy(L.sun).multiplyScalar(L.key * 1.5);
    U.uSkyCol.value.copy(L.sky).multiplyScalar(1.1); U.uGroundCol.value.copy(L.ground); U.uRim.value.copy(L.rim); U.uLamp.value = L.lamp;
    this.runners.update(x, this.phase, run, pack, Math.min(1, Math.max(0, (this.km - 4.7) / 0.45)));

    // calm area behind the text
    const c = this.calm, e = 1 - Math.exp(-dt * 7);
    this.calmNow.x += (c.x - this.calmNow.x) * e; this.calmNow.y += (1 - c.y - this.calmNow.y) * e;
    this.calmNow.z += (c.w - this.calmNow.z) * e; this.calmNow.w += (c.h - this.calmNow.w) * e;
    this.calmAmt += (c.amount - this.calmAmt) * e;
    this.calmCol.lerp(col.set(c.color), e);
    this.lens += (this.lensTo - this.lens) * (1 - Math.exp(-dt * 9));

    // 1 the picture, 2 a character for every cell, 3 paint
    const g = this.gridScale, P = this.paint!.uniforms;
    this.r.setRenderTarget(this.world); this.r.render(this.land.scene, this.cam);
    this.quad.material = this.match!; this.r.setRenderTarget(this.cells); this.r.render(this.quadScene, this.flat);
    P.uTime.value = t; P.uLens.value = this.o.reduced ? 0 : this.lens;
    P.uIntro.value = this.o.reduced || this.introAt < 0 ? (this.o.reduced ? 1 : 0) : Math.min(1, (now - this.introAt) / 1500);
    colS.copy(this.calmCol).convertLinearToSRGB(); P.uCalmCol.value.set(colS.r, colS.g, colS.b, this.calmAmt);
    this.quad.material = this.paint!;
    this.r.setRenderTarget(null);
    const dpr = this.r.getPixelRatio();
    this.r.setViewport(0, 0, (this.w * dpr * g.x) / dpr, (this.h * dpr * g.y) / dpr);
    this.r.render(this.quadScene, this.flat);
    this.rf.setViewport(0, 0, this.w * g.x, this.h * g.y);
    this.rf.render(this.front, this.cam);
    this.o.onFrame?.({ km: this.km, speed: Math.min(1, v / 24) });
  }

  dispose() {
    this.stop(); this.land.dispose(); this.world.dispose(); this.cells.dispose(); this.atlasTex?.dispose(); this.match?.dispose(); this.paint?.dispose();
    this.runners.mesh.geometry.dispose(); this.r.dispose(); this.rf.dispose();
  }
}
const col = new Color(), colS = new Color();
/** A colour as the display values the paint pass works in. */
const srgb = (h: string) => new Color(h).convertLinearToSRGB();
