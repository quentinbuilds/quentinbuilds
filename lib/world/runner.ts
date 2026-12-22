import {
  BufferAttribute, DataTexture, FloatType, InstancedBufferAttribute, InstancedBufferGeometry,
  Mesh, NearestFilter, RGBAFormat, ShaderMaterial, Vector3, Vector4, Color, type IUniform,
} from "three";
import { look, tone } from "../look";
import { BONES, makeBones, pose } from "./pose";
import { RUNNER_MESH } from "./runner-mesh";

const FRAMES = 48;

function unpack() {
  const bin = atob(RUNNER_MESH);
  const u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  const dv = new DataView(u8.buffer);
  const V = dv.getUint32(0, true), I = dv.getUint32(4, true);
  const pos = new Float32Array(V * 3), nor = new Float32Array(V * 3), skin = new Float32Array(V * 4);
  for (let i = 0; i < V; i++) {
    const o = 8 + i * 16;
    for (let q = 0; q < 3; q++) { pos[i * 3 + q] = dv.getInt16(o + q * 2, true) / 16000; nor[i * 3 + q] = dv.getInt8(o + 6 + q) / 127; }
    skin[i * 4] = dv.getUint8(o + 10); skin[i * 4 + 1] = dv.getUint8(o + 11);
    skin[i * 4 + 2] = dv.getUint8(o + 12) / 255; skin[i * 4 + 3] = dv.getUint8(o + 9);
  }
  const idx = new Uint16Array(u8.buffer.slice(8 + V * 16, 8 + V * 16 + I * 2));
  return { pos, nor, skin, idx };
}

/** Row 0..FRAMES-1 hold the run cycle, the last row holds the lead runner's live pose. */
function poseTexture() {
  const w = BONES * 3, h = FRAMES + 1;
  const data = new Float32Array(w * h * 4);
  const bones = makeBones();
  const write = (row: number) => {
    for (let b = 0; b < BONES; b++) {
      const e = bones[b].elements;
      for (let r = 0; r < 3; r++) {
        const o = (row * w + b * 3 + r) * 4;
        data[o] = e[r]; data[o + 1] = e[4 + r]; data[o + 2] = e[8 + r]; data[o + 3] = e[12 + r];
      }
    }
  };
  for (let f = 0; f < FRAMES; f++) { pose(f / FRAMES, 1, bones); write(f); }
  const tex = new DataTexture(data, w, h, RGBAFormat, FloatType);
  tex.minFilter = tex.magFilter = NearestFilter;
  tex.needsUpdate = true;
  return { tex, live: (phase: number, run: number) => { pose(phase, run, bones); write(FRAMES); tex.needsUpdate = true; } };
}

const vert = /* glsl */ `
  precision highp float;
  uniform highp sampler2D uPose;
  uniform float uPhase;
  attribute vec4 skin;
  attribute vec4 iPos;   // x, z, scale, phase offset (below -1 = live pose)
  attribute vec3 iShirt;
  attribute vec3 iBag;
  varying vec3 vN; varying vec3 vW; varying float vMat; varying vec3 vShirt; varying vec3 vBag; varying vec3 vB;
  vec4 row(int b, int r, int f) { return texelFetch(uPose, ivec2(b * 3 + r, f), 0); }
  mat4 bone(int b, int f) {
    vec4 a = row(b, 0, f), c = row(b, 1, f), d = row(b, 2, f);
    return mat4(a.x, c.x, d.x, 0., a.y, c.y, d.y, 0., a.z, c.z, d.z, 0., a.w, c.w, d.w, 1.);
  }
  void main() {
    int f = iPos.w < -1. ? ${FRAMES} : int(floor(fract(uPhase + iPos.w) * ${FRAMES}.));
    mat4 m = bone(int(skin.x), f) * skin.z + bone(int(skin.y), f) * (1. - skin.z);
    vec4 p = m * vec4(position, 1.);
    vec3 n = mat3(m) * normal;
    p.xyz *= iPos.z;
    p.x += iPos.x; p.z += iPos.y;
    vN = normalize(n); vW = p.xyz; vMat = skin.w; vShirt = iShirt; vBag = iBag; vB = position;
    gl_Position = projectionMatrix * viewMatrix * p;
  }`;

const frag = /* glsl */ `
  precision highp float;
  uniform vec3 uCap, uShorts, uShoe, uLampCol, uSunDir, uSunCol, uSkyCol, uGroundCol, uRim;
  uniform float uFade, uLamp;
  varying vec3 vN; varying vec3 vW; varying float vMat; varying vec3 vShirt; varying vec3 vBag; varying vec3 vB;
  vec3 lin(vec3 c) { return pow(c, vec3(2.2)); }
  void main() {
    int m = int(vMat + .5);
    vec3 c = lin(vec3(.86, .60, .46));
    if (m == 1) { c = vShirt; }
    if (m == 2) c = uShorts;
    if (m == 3) c = uShoe;
    if (m == 4) c = uCap;
    if (m == 5) c = vBag;
    if (m == 6) c = uShoe;
    if (m == 7) c = uCap;
    if (m == 8) c = uShorts;
    // a reflective band across the bag, as on the real thing
    if (m == 5 && abs(vB.y - 1.33) < .014) c = lin(vec3(1., .95, .85)) * 1.25;
    vec3 N = normalize(vN), V = normalize(cameraPosition - vW);
    float up = N.y * .5 + .5;
    vec3 amb = mix(uGroundCol, uSkyCol, up);
    float d = dot(N, uSunDir);
    float key = smoothstep(-.12, .75, d);
    float fill = max(dot(N, normalize(vec3(.35, .5, .8))), 0.);
    vec3 l = vec3(mod(vW.x + 6., 12.) - 6., vW.y - 4.7, vW.z + 2.3);
    vec3 lamp = uLampCol * uLamp * 5.6 / (1. + dot(l, l) * .16) * max(dot(N, -normalize(l)) * .8 + .2, 0.);
    float rim = (m == 2 ? .12 : 1.) * pow(1. - max(dot(N, V), 0.), 3.2) * smoothstep(-.5, .5, d + .25);
    vec3 col = c * (vec3(.2, .15, .13) + amb + uSunCol * key + uSkyCol * fill * .6 + lamp) + uRim * rim * .85;
    gl_FragColor = vec4(pow(col, vec3(1. / 2.2)), 1.) * uFade;
  }`;

export type Crew = { x: number; z: number; s: number; o: number; shirt: string; bag: string }[];

export class Runners {
  mesh: Mesh;
  uniforms: Record<string, IUniform>;
  /** Ground positions, for the shadows. */
  feet: Vector4[];
  private pose = poseTexture();
  private inst: InstancedBufferAttribute;
  private geo: InstancedBufferGeometry;

  constructor(private crew: Crew) {
    const { pos, nor, skin, idx } = unpack();
    const g = (this.geo = new InstancedBufferGeometry());
    g.setAttribute("position", new BufferAttribute(pos, 3));
    g.setAttribute("normal", new BufferAttribute(nor, 3));
    g.setAttribute("skin", new BufferAttribute(skin, 4));
    g.setIndex(new BufferAttribute(idx, 1));
    const n = crew.length;
    this.feet = crew.map(() => new Vector4());
    this.inst = new InstancedBufferAttribute(new Float32Array(n * 4), 4);
    const col = (k: "shirt" | "bag") => {
      const a = new Float32Array(n * 3), c = new Color();
      crew.forEach((r, i) => c.set(tone(r[k])).toArray(a, i * 3)); // Color converts to linear
      return new InstancedBufferAttribute(a, 3);
    };
    g.setAttribute("iPos", this.inst);
    g.setAttribute("iShirt", col("shirt"));
    g.setAttribute("iBag", col("bag"));
    g.instanceCount = 1;
    this.uniforms = {
      uPose: { value: this.pose.tex }, uPhase: { value: 0 }, uFade: { value: 1 }, uLamp: { value: 0 },
      uCap: { value: new Color(tone("#ff5c24")) }, uShorts: { value: new Color(tone("#121c4d")) }, uShoe: { value: new Color(tone("#f7edd6")) }, uLampCol: { value: new Color(look.shade.lamp) },
      uSunDir: { value: new Vector3(0.6, 0.35, -0.7).normalize() },
      uSunCol: { value: new Color() }, uSkyCol: { value: new Color() }, uGroundCol: { value: new Color() }, uRim: { value: new Color() },
    };
    this.mesh = new Mesh(g, new ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms: this.uniforms, premultipliedAlpha: true }));
    this.mesh.frustumCulled = false;
  }

  /** @param pack 0..1, how much of the crew has caught up with the lead runner
   *  @param bunch 0..1, how tightly they run together */
  update(x: number, phase: number, run: number, pack: number, bunch = 0) {
    this.pose.live(phase, run);
    this.uniforms.uPhase.value = phase;
    const a = this.inst.array as Float32Array;
    this.crew.forEach((r, i) => {
      const lag = i === 0 ? 0 : (1 - pack) * (9 + (i % 5) * 1.5);
      a.set([x + r.x * (1 - bunch * 0.62) + bunch * 0.4 - lag, r.z, r.s, i === 0 ? -9 : r.o], i * 4);
    });
    this.inst.needsUpdate = true;
    this.geo.instanceCount = pack > 0.001 ? this.crew.length : 1;
    this.feet.forEach((f, i) => f.set(a[i * 4], a[i * 4 + 1], i === 0 ? 1 : pack > 0.001 ? 1 : 0, 0));
  }
}
