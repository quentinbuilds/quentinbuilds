import {
  BufferAttribute, BufferGeometry, Color, Group, LinearFilter, Mesh, PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, Texture,
  Vector3, Vector4, type IUniform, DoubleSide, CanvasTexture,
} from "three";
import { Kit, seeded } from "./build";
import { brokemon, companion, lettering, reel, SLIDE, slides, type Screen } from "./screens";
import { COMMON, groundFrag, planeVert, screenFrag, screenVert, seaFrag, skyFrag, skyVert, solidFrag, solidVert } from "./shaders";
import { makeLight, type Light } from "./time";
import { look, tone } from "../look";
void COMMON; void LinearFilter; void CanvasTexture;

/** One kilometre of the route, in world units. */
export const KM = 48;
export const STOPS = { start: -0.1, viralense: 1, paradeq: 2, water: 2.5, kilometer: 3.25, hackathons: 4.1, hintora: 4.62, finish: 5.2 } as const;
export type StopId = keyof typeof STOPS;

const CREAM = "#fff1d6", ORANGE = "#ff8a3d", RED = "#ff5426", INK = "#0b1a5e", STEEL = "#3a4a8c", BLUE = "#2b5be0", GOLD = "#ffc65c", WOOD = "#a5602f";

export class Landscape {
  scene = new Scene();
  light: Light = makeLight();
  uniforms: Record<string, IUniform>;
  private screens: { s: Screen; mesh: Mesh }[] = [];
  private spin: Group[] = [];
  private far = new Group();
  private phones!: ShaderMaterial;
  private arm: { yaw: Group; a: Group; b: Group; c: Group; part: Mesh }[] = [];
  private belt: Mesh[] = [];
  private smoke: Mesh[] = [];
  private solid: ShaderMaterial;
  private feet: Vector4[];
  private disposables: { dispose(): void }[] = [];

  constructor(feet: Vector4[]) {
    this.feet = feet;
    const L = this.light;
    this.uniforms = {
      uTop: { value: L.top }, uCloud: { value: L.cloud }, uMid: { value: L.mid }, uLow: { value: L.low }, uGlow: { value: L.glow }, uSun: { value: L.sun },
      uSky: { value: L.sky }, uGround: { value: L.ground }, uDir: { value: L.dir }, uGlowAmt: { value: 0 }, uSunY: { value: 0 },
      uLamp: { value: 0 }, uKey: { value: 0 }, uStars: { value: 0 }, uTime: { value: 0 }, uDrift: { value: 0 },
      ...Object.fromEntries((["pale", "disk", "lamp", "grassA", "grassB", "sand", "tar"] as const).map((k) => [`u${k[0].toUpperCase()}${k.slice(1)}${k === "lamp" ? "Col" : ""}`, { value: new Color(look.shade[k]) }])),
      uSea: { value: new Color(look.shade.sea ?? "#000") }, uSeaAmt: { value: look.shade.sea ? 1 : 0 },
      uInvView: { value: null }, uInvProj: { value: null },
    };
    this.solid = this.mat(solidVert, solidFrag);
    this.solid.side = DoubleSide;
    this.sky(); this.land(); this.horizon(); this.lamps(); this.boards();
    this.viralense(); this.paradeq(); this.water(); this.kilometer(); this.hackathons(); this.hintora(); this.finish();
  }

  // ---- helpers
  private mat(v: string, f: string, extra: Record<string, IUniform> = {}) {
    const m = new ShaderMaterial({ vertexShader: v, fragmentShader: f, uniforms: { ...this.uniforms, ...extra } });
    this.disposables.push(m);
    return m;
  }
  private put(k: Kit, parent: Scene | Group = this.scene) {
    const m = new Mesh(k.build(), this.solid);
    this.disposables.push(m.geometry);
    parent.add(m);
    return m;
  }
  private panel(tex: Texture, w: number, h: number, at: [number, number, number], { rotY = 0, lit = 1, cut = 0, tint = CREAM as string | null, rotX = 0 } = {}, parent: Scene | Group = this.scene) {
    const m = new Mesh(new PlaneGeometry(w, h), this.mat(screenVert, screenFrag, {
      uMap: { value: tex }, uTint: { value: tint ? new Color("#ffffff") : new Color("#ffffff") }, uCut: { value: cut }, uLit: { value: lit },
    }));
    m.position.set(...at); m.rotation.set(rotX, rotY, 0);
    this.disposables.push(m.geometry, tex);
    parent.add(m);
    return m;
  }
  private live(s: Screen, w: number, h: number, at: [number, number, number], rotY = 0, parent: Scene | Group = this.scene) {
    const mesh = this.panel(s.tex, w, h, at, { rotY }, parent);
    this.screens.push({ s, mesh });
    return mesh;
  }

  // ---- setting
  private sky() {
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    const m = new Mesh(g, this.mat(skyVert, skyFrag));
    (m.material as ShaderMaterial).depthWrite = false; (m.material as ShaderMaterial).depthTest = false;
    m.frustumCulled = false; m.renderOrder = -10;
    this.scene.add(m);
  }
  private land() {
    const g = new Mesh(new PlaneGeometry(900, 52).rotateX(-Math.PI / 2), this.mat(planeVert, groundFrag, { uFeet: { value: this.feet } }));
    g.position.set(KM * 2.5, 0, -2);
    const s = new Mesh(new PlaneGeometry(4000, 1400).rotateX(-Math.PI / 2), this.mat(planeVert, seaFrag));
    s.position.set(KM * 2.5, -0.45, -705); s.renderOrder = -5;
    this.scene.add(g, s);
    // reeds along the water, pines and posts by the road
    const r = seeded(77), k = new Kit(), t = new Kit();
    const clear = Object.values(STOPS).filter((v) => v > 0).map((v) => v * KM);
    // The stretch up to the start line repeats with the ground, once per kilometre.
    const spread = (n: number, f: (x: number, r: () => number) => void) => {
      for (let i = 0; i < n; i++) { const u = (i / n) * KM + r() * 0.6, s = 1 + Math.floor(r() * 1e6); for (const x of [u - 2 * KM, u - KM, u]) if (x < 28) f(x, seeded(s)); }
      const m = Math.round((n * 260) / KM);
      for (let i = 0; i < m; i++) f(28 + (i / m) * 260 + r() * 0.6, r);
    };
    spread(84, (x, r) => {
      const z = -5.2 - r() * 2.6, h = 0.5 + r() * 1.1;
      k.cyl(0.012, 0.045, h, r() > 0.4 ? "#4d6a35" : "#a08a45", { at: [x, h / 2 - 0.1, z], rot: [0, 0, (r() - 0.5) * 0.5] }, 3);
    });
    spread(12, (x, r) => k.rock(0.18 + r() * 0.42, "#6f7fb4", { at: [x, -0.05, -5.8 - r() * 2], rot: [r(), r(), r()] }));
    // spruces, in small groups between the stops
    spread(7, (x, r) => {
      const h = 3.4 + r() * 4.2, z = -5.4 - r() * 1.4;
      if (clear.some((c) => x > c - 9 && x < c + 19) || (x < 28 && h < 6)) return;
      t.cyl(0.08, 0.13, h * 0.3, "#4a3040", { at: [x, h * 0.15, z] }, 5);
      for (let q = 0; q < 4; q++) t.cyl(0.02, (1.15 - q * 0.23) * h * 0.2, h * 0.34, q % 2 ? "#1f5350" : "#194448", { at: [x, h * (0.3 + q * 0.19), z], rot: [0, r() * 3, 0] }, 7);
    });
    this.put(k); this.put(t);
  }
  /** Across the water: the Öresund bridge, Malmö with the Turning Torso, and the Lillgrund turbines. */
  private horizon() {
    const k = new Kit(), Z = -330, c = "#1c3a92", c2 = "#24459f";
    const px = [40, 118];
    for (const x of px) for (const z of [-7, 7]) { k.box(4.4, 72, 3.4, c, { at: [x, 36, Z + z] }); }
    k.box(560, 3.2, 12, c, { at: [79, 18, Z] }); k.box(560, 1, 12, c, { at: [79, 12.4, Z] });
    for (let x = -190; x < 350; x += 13) { if (!px.some((p) => Math.abs(p - x) < 6)) k.box(1.6, 13, 6, c, { at: [x, 6, Z] }); }
    for (const x of px) for (let q = 1; q <= 9; q++) for (const s of [-1, 1]) k.beam([x, 24 + q * 5, Z], [x + s * q * 4.2, 19, Z], 0.42, c2);
    // Malmö
    const r = seeded(9);
    for (let i = 0; i < 46; i++) { const h = 5 + r() * 13; k.box(7 + r() * 8, h, 8, i % 3 ? c : c2, { at: [250 + i * 6.3, h / 2, Z - 10 - r() * 20] }); }
    for (let i = 0; i < 9; i++) k.box(9.5, 8.4, 9.5, i % 2 ? c2 : "#2b4fae", { at: [322, 6 + i * 8.9, Z - 6], rot: [0, i * 0.19, 0] });
    for (let i = 0; i < 90; i++) k.box(0.9, 0.9, 0.4, GOLD, { at: [252 + r() * 280, 3 + r() * 11, Z + 1], glow: 1 });
    this.put(k, this.far);
    for (let i = 0; i < 6; i++) {
      const x = -92 + i * 27 + (i % 2) * 8, h = 30, z = -240 - (i % 3) * 24;
      this.put(new Kit().cyl(0.5, 1, h, "#a9bdf5", { at: [x, h / 2, z] }), this.far);
      const rotor = new Kit();
      for (let b = 0; b < 3; b++) { const a = (b * Math.PI * 2) / 3; rotor.beam([0, 0, 0], [Math.sin(a) * 15, Math.cos(a) * 15, 0], 0.55, "#c9d6fb"); }
      const g = new Group(); g.position.set(x, h, z + 1.5); g.rotation.z = i; this.put(rotor, g); this.far.add(g); this.spin.push(g);
    }
    this.scene.add(this.far);
  }
  private lamps() {
    const k = new Kit();
    for (let x = -108; x <= KM * 5.2 + 90; x += 12) {
      k.cyl(0.05, 0.08, 5.2, "#24357f", { at: [x, 2.6, -2.9] }, 6);
      k.beam([x, 5.15, -2.9], [x, 5.3, -1.9], 0.045, "#24357f");
      k.box(0.34, 0.12, 0.72, "#ffb14e", { at: [x, 5.22, -2.0], glow: 1 });
    }
    this.put(k);
  }
  /** Big numerals standing in the grass at every kilometre. */
  private boards() {
    for (let n = 1; n <= 4; n++) this.panel(lettering(String(n), 256, 300, CREAM, null, 140), 3.4, 4, [n * KM - 11.5, 2, -4.6], { cut: 0.5, lit: 0.55 });
  }

  // ---- stops
  private viralense() {
    const x = STOPS.viralense * KM, k = new Kit().origin([x + 6.4, 0, -10], -0.16);
    k.box(6.1, 10.6, 0.5, INK, { at: [0, 6.1, 0] });
    k.box(6.4, 10.9, 0.3, CREAM, { at: [0, 6.1, -0.12] });
    for (const s of [-1, 1]) { k.beam([s * 2.4, 0, -0.4], [s * 2.4, 6, -0.4], 0.12, STEEL); k.beam([s * 2.4, 0, -3.4], [s * 2.4, 5, -0.5], 0.1, STEEL); }
    k.box(7.2, 0.9, 4.4, WOOD, { at: [0, 0, 1] });
    // ring light and camera on a tripod, filming the phone
    k.origin([x + 1.3, 0, -4.6], 0.5);
    k.ring(0.86, 0.12, CREAM, { at: [0, 3.0, 0], glow: 1 });
    for (const a of [0, 2.1, 4.2]) k.beam([0, 1.9, 0], [Math.cos(a) * 0.95, 0, Math.sin(a) * 0.95], 0.05, INK);
    k.box(0.72, 0.5, 0.5, INK, { at: [0, 2.95, 0] }); k.cyl(0.2, 0.24, 0.5, INK, { at: [0, 2.95, -0.4], rot: [Math.PI / 2, 0, 0] });
    this.put(k);
    const g = new Group(); g.position.set(x + 6.4, 6.1, -10); g.rotation.y = -0.16; this.scene.add(g);
    this.live(reel(), 5.5, 9.8, [0, 0, 0.28], 0, g);
  }
  private paradeq() {
    const x = STOPS.paradeq * KM, k = new Kit().origin([x + 6, 0, -14], -0.1);
    k.box(14.2, 8.2, 0.3, INK, { at: [0, 6.1, -0.2] });
    for (const s of [-1, 1]) { k.box(0.35, 10.8, 0.35, STEEL, { at: [s * 7.5, 5.4, 0] }); k.box(0.6, 2.2, 0.7, INK, { at: [s * 6.6, 1.1, 0.8] }); }
    k.box(15.4, 0.35, 0.35, STEEL, { at: [0, 10.7, 0] }); k.box(13, 0.7, 3, STEEL, { at: [0, 0.35, 1.2] }); k.box(17, 0.5, 13, WOOD, { at: [0, -0.24, 4] });
    // the presenter
    k.cyl(0.24, 0.34, 1.15, RED, { at: [-4.6, 1.6, 1.8] }); k.ball(0.24, "#d9a07c", { at: [-4.6, 2.45, 1.8] });
    // the audience, each with a phone up
    const r = seeded(31), ph = new Kit().origin([x + 6, 0, -14], -0.1);
    for (let row = 0; row < 4; row++) for (let i = 0; i < 12; i++) {
      const px = -6.4 + i * 1.16 + (row % 2) * 0.55 + r() * 0.2, pz = 3.9 + row * 1.2, h = 0.95 + r() * 0.25;
      k.cyl(0.2, 0.33, h, [BLUE, STEEL, "#5b3a78", "#28418f"][(i + row) % 4], { at: [px, h / 2, pz] }, 7);
      k.ball(0.2, "#6b4a56", { at: [px, h + 0.18, pz] });
      if (r() > 0.16) ph.box(0.3, 0.46, 0.05, CREAM, { at: [px + 0.3, h + 0.34, pz + 0.12], rot: [-0.3, 0, 0], glow: 1 });
    }
    this.put(k);
    this.phones = this.mat(solidVert, /* glsl */ `${COMMON} uniform vec3 uPh; varying vec3 vN, vW, vC; varying float vG; void main() { gl_FragColor = finish(fog(mix(uPh, vec3(1.), .25), vW)); }`, { uPh: { value: new Color(CREAM) } });
    const m = new Mesh(ph.build(), this.phones); this.scene.add(m); this.disposables.push(m.geometry);
    const g = new Group(); g.position.set(x + 6, 6.1, -14); g.rotation.y = -0.1; this.scene.add(g);
    this.live(slides(), 13.6, 7.65, [0, 0, 0], 0, g);
  }
  private water() {
    const x = STOPS.water * KM, k = new Kit().origin([x + 3.2, 0, -5.2], -0.08);
    // a tent, a table and a lot of cups
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.cyl(0.06, 0.06, 3, CREAM, { at: [sx * 3.1, 1.5, sz * 1.3 - 0.4] }, 6);
    for (let i = 0; i < 6; i++) k.box(1.08, 0.12, 3.3, i % 2 ? CREAM : ORANGE, { at: [-2.7 + i * 1.08, 3.35, 0.35], rot: [0.42, 0, 0] });
    for (let i = 0; i < 6; i++) k.box(1.08, 0.12, 2.2, i % 2 ? CREAM : ORANGE, { at: [-2.7 + i * 1.08, 3.35, -1.95], rot: [-0.5, 0, 0] });
    k.box(5.8, 0.12, 1.2, CREAM, { at: [0, 1.05, 0.5] }); k.box(5.8, 1, 0.06, BLUE, { at: [0, 0.5, 1.06] });
    const r = seeded(5);
    for (let row = 0; row < 3; row++) for (let i = 0; i < 15; i++) if (r() > 0.12) k.cyl(0.1, 0.075, 0.24, row % 2 ? "#ffd9a8" : ORANGE, { at: [-2.6 + i * 0.37, 1.24 + (row === 2 && i % 3 === 0 ? 0.24 : 0), 0.2 + row * 0.3] }, 8);
    k.cyl(0.4, 0.4, 0.9, RED, { at: [2.3, 1.55, -0.1] });
    for (let i = 0; i < 9; i++) k.cyl(0.09, 0.07, 0.22, ORANGE, { at: [-3 + r() * 8, 0.09, 2 + r() * 2.4], rot: [1.5, r() * 6, 0] }, 7);
    // helper behind the table
    k.cyl(0.25, 0.32, 1.2, GOLD, { at: [-1.2, 1.2, -0.5] }); k.ball(0.23, "#c98e6c", { at: [-1.2, 2.05, -0.5] }); k.beam([-1.0, 1.6, -0.4], [-0.5, 1.5, 0.7], 0.08, GOLD);
    this.put(k);
    this.panel(lettering("FREE", 512, 110, INK, GOLD, 130), 5.4, 0.95, [x + 3.2 + 0.1, 2.5, -4.1], { rotY: -0.08, lit: 0.7 });
  }
  private kilometer() {
    const x = STOPS.kilometer * KM, k = new Kit();
    // start gate
    k.origin([x + 9, 0, 0], 0);
    for (const z of [-3.4, 2.6]) k.box(0.7, 6, 0.7, ORANGE, { at: [0, 3, z] });
    k.box(0.72, 1.5, 7, ORANGE, { at: [0, 6.1, -0.4] });
    // the sauna by the water, and the cold plunge next to it
    k.origin([x + 5.5, 0, -11.5], -0.35);
    k.cyl(1.9, 1.9, 5.6, WOOD, { at: [0, 2.1, 0], rot: [0, 0, Math.PI / 2] }, 18);
    for (const q of [-2.2, 0, 2.2]) k.cyl(1.95, 1.95, 0.14, INK, { at: [q, 2.1, 0], rot: [0, 0, Math.PI / 2] }, 18);
    k.box(1.3, 1.5, 0.1, GOLD, { at: [0.2, 2.3, 1.87], glow: 1 }); k.box(0.09, 1.5, 0.14, WOOD, { at: [0.2, 2.3, 1.89] });
    k.cyl(0.16, 0.16, 1.7, INK, { at: [1.6, 4.7, 0] }); k.box(11, 0.5, 6, WOOD, { at: [-1.4, -0.1, 0.8] });
    k.cyl(1.15, 1, 1.1, WOOD, { at: [-4.7, 0.55, 1] }, 14); k.cyl(1.02, 1.02, 0.06, "#a8c4ff", { at: [-4.7, 1.08, 1], glow: 0.5 }, 14);
    // bunting
    k.origin([x - 4, 0, -4.4]);
    for (let i = 0; i < 26; i++) { const u = i / 25, y = 4.3 - Math.sin(u * Math.PI * 3 - Math.floor(u * 3) * Math.PI) * 0; k.cyl(0.0, 0.26, 0.55, [ORANGE, CREAM, RED, SLIDE[1]][i % 4], { at: [u * 13, y - Math.abs(Math.sin(u * Math.PI * 2)) * 0.6, 0], rot: [Math.PI, 0, 0] }, 3); }
    this.put(k);
    this.panel(lettering("5K", 256, 90, CREAM, RED, 140), 5.6, 1.3, [x + 9 - 0.38, 6.1, -0.4], { rotY: -Math.PI / 2, lit: 0.7 });
    for (let i = 0; i < 5; i++) { const s = this.put(new Kit().rock(0.5, "#dfe6ff")); this.smoke.push(s); s.userData = { x: x + 7.1, i }; }
  }
  private hackathons() {
    const x = STOPS.hackathons * KM, k = new Kit().origin([x + 6.6, 0, -11], -0.14);
    // a handheld the size of a house
    k.box(9.2, 12.4, 1.6, "#e9e2d2", { at: [0, 6.6, 0] }); k.box(11, 0.8, 5, WOOD, { at: [0, 0, 1] });
    k.box(8, 6.1, 0.2, "#3a4577", { at: [0, 9, 0.78] });
    k.box(0.85, 2.7, 0.4, INK, { at: [-2.5, 3.6, 0.9] }); k.box(2.7, 0.85, 0.4, INK, { at: [-2.5, 3.6, 0.9] });
    k.cyl(0.66, 0.66, 0.45, RED, { at: [3.2, 4.2, 0.9], rot: [Math.PI / 2, 0, 0] }, 18); k.cyl(0.66, 0.66, 0.45, RED, { at: [1.5, 3.2, 0.9], rot: [Math.PI / 2, 0, 0] }, 18);
    for (const q of [-0.7, 0.7]) k.box(1, 0.26, 0.3, "#8b93b8", { at: [q, 1.5, 0.9], rot: [0, 0, 0.4] });
    k.box(0.34, 0.34, 0.3, RED, { at: [-3.6, 9.4, 0.85], glow: 1 });
    // conveyor
    k.origin([x - 0.4, 0, -4.9]); k.box(7.4, 0.3, 1.1, INK, { at: [1.2, 0.95, 0] }); for (const q of [-2, 1.2, 4.4]) k.box(0.2, 0.9, 0.9, STEEL, { at: [q, 0.45, 0] });
    this.put(k);
    const g = new Group(); g.position.set(x + 6.6, 9, -11); g.rotation.y = -0.14; this.scene.add(g);
    this.live(brokemon(), 7.3, 5.3, [Math.sin(-0.14) * 0, 0, 0.95], 0, g);
    for (let i = 0; i < 5; i++) { const p = this.put(new Kit().box(0.5, 0.5, 0.5, i === 2 ? RED : "#9fb6f7", { glow: 0.25 })); p.userData = { x: x - 2.8, i }; this.belt.push(p); }
    // the sorting arm
    const yaw = new Group(), a = new Group(), b = new Group(), c = new Group();
    yaw.position.set(x + 0.8, 0, -6.6);
    this.put(new Kit().cyl(0.55, 0.7, 0.7, INK, { at: [0, 0.35, 0] }), yaw); a.position.y = 0.8;
    this.put(new Kit().box(0.42, 2.6, 0.42, ORANGE, { at: [0, 1.3, 0] }).ball(0.36, INK), a); b.position.y = 2.6;
    this.put(new Kit().box(0.34, 2.1, 0.34, ORANGE, { at: [0, 1.05, 0] }).ball(0.3, INK), b); c.position.y = 2.1;
    this.put(new Kit().box(0.7, 0.16, 0.3, INK).box(0.1, 0.5, 0.26, INK, { at: [-0.3, 0.28, 0] }).box(0.1, 0.5, 0.26, INK, { at: [0.3, 0.28, 0] }), c);
    const part = this.put(new Kit().box(0.46, 0.46, 0.46, RED, { at: [0, 0.45, 0], glow: 0.25 }), c);
    yaw.add(a); a.add(b); b.add(c); this.scene.add(yaw); this.arm.push({ yaw, a, b, c, part });
  }
  private hintora() {
    const x = STOPS.hintora * KM, k = new Kit().origin([x + 6, 0, -11], -0.12);
    k.box(12.4, 8.3, 0.4, INK, { at: [0, 6, -0.1] }); k.box(1, 2, 0.8, STEEL, { at: [0, 1, -0.2] }); k.box(9, 0.7, 5, WOOD, { at: [0, 0, 1] });
    this.put(k);
    const g = new Group(); g.position.set(x + 6, 6, -11); g.rotation.y = -0.12; this.scene.add(g);
    this.live(companion(), 11.8, 7.7, [0, 0, 0.15], 0, g);
  }
  private finish() {
    const x = STOPS.finish * KM + 7, k = new Kit();
    for (const z of [-3.6, 2.8]) { k.box(0.9, 6.8, 0.9, BLUE, { at: [x, 3.4, z] }); k.box(1.5, 0.4, 1.5, INK, { at: [x, 0.2, z] }); }
    k.box(0.9, 1.9, 7.4, BLUE, { at: [x, 7, -0.4] });
    for (let i = 0; i < 16; i++) k.box(0.02, 0.24, 0.42, i % 2 ? CREAM : INK, { at: [x - 0.47, 5.9, -3.8 + i * 0.44] });
    for (let i = 0; i < 9; i++) { // feather flags leading in
      const fx = x - 22 + i * 5.4 + (i > 3 ? 7 : 0), col = [RED, ORANGE, GOLD][i % 3];
      k.cyl(0.035, 0.035, 4.6, CREAM, { at: [fx, 2.3, -4.4] }, 5); k.box(0.95, 2.9, 0.04, col, { at: [fx + 0.5, 3.1, -4.4], rot: [0, 0, 0.06] });
    }
    this.put(k);
    this.panel(lettering("QuentinAI", 384, 100, CREAM, BLUE, 130), 6.6, 1.65, [x - 0.47, 7, -0.4], { rotY: -Math.PI / 2, lit: 0.5 });
  }

  // ---- every frame
  update(t: number, camera: PerspectiveCamera, drift: number) {
    const u = this.uniforms, L = this.light;
    u.uGlowAmt.value = L.glowAmt; u.uSunY.value = L.sunY; u.uLamp.value = L.lamp; u.uKey.value = L.key; u.uStars.value = L.stars;
    u.uTime.value = t; u.uDrift.value = drift;
    u.uInvView.value = camera.matrixWorld; u.uInvProj.value = camera.projectionMatrixInverse;
    // three copies uniforms per material, so point the shared objects at the camera once
    this.far.position.x = camera.position.x - (camera.position.x + drift) * 0.26 - 34;
    this.spin.forEach((g, i) => (g.rotation.z = i + t * (0.5 + i * 0.04)));
    const near = (m: Vector3 | number) => Math.abs((typeof m === "number" ? m : m.x) - camera.position.x) < 46;
    this.belt.forEach((p) => (p.visible = near(STOPS.hackathons * KM))); this.smoke.forEach((p) => (p.visible = near(STOPS.kilometer * KM)));
    this.screens.forEach(({ s, mesh }) => { mesh.getWorldPosition(tmp); if (near(tmp)) s.tick(t); });
    if (near(STOPS.paradeq * KM)) (this.phones.uniforms.uPh.value as Color).set(tone(SLIDE[Math.floor(t / 3) % 4] === INK ? GOLD : SLIDE[Math.floor(t / 3) % 4]));
    if (near(STOPS.kilometer * KM)) this.smoke.forEach((s) => {
      const k = (t * 0.22 + s.userData.i / 5) % 1;
      s.position.set(s.userData.x + k * k * 3.4, 5.6 + k * 4.2, -11.8); s.scale.setScalar(0.35 + k * 1.5 * (1 - k * 0.6));
    });
    if (near(STOPS.hackathons * KM)) this.sort(t);
  }
  /** The arm waits for the red part, lifts it off the belt and drops it behind. */
  private sort(t: number) {
    const T = 6, k = (t % T) / T;
    this.belt.forEach((p) => {
      const u = (k + p.userData.i / 5) % 1;
      p.position.set(p.userData.x + u * 7.2, 1.36, -4.9);
      if (p.userData.i === 2) p.visible = u < 0.5; // from here the arm holds it
    });
    const at = (k + 2 / 5) % 1; // where the red part is
    const ease = (a: number, b: number) => { const q = Math.min(1, Math.max(0, (at - a) / (b - a))); return q * q * (3 - 2 * q); };
    const reach = ease(0.3, 0.48) - ease(0.54, 0.7), turn = ease(0.56, 0.72) - ease(0.86, 1);
    const { yaw, a, b, c, part } = this.arm[0];
    yaw.rotation.y = -Math.PI / 2 + turn * 2.2; // local x points at the belt
    a.rotation.z = -0.15 - reach * 0.32; b.rotation.z = -1.25 - reach * 0.72; c.rotation.z = -1.5 + reach * 0.9;
    part.visible = at >= 0.5 && at < 0.84;
  }
  dispose() { this.disposables.forEach((d) => d.dispose()); }
}
const tmp = new Vector3();
