import { BufferAttribute, BufferGeometry, Color, Euler, Matrix4, Quaternion, Vector3 } from "three";
import { BoxGeometry, CylinderGeometry, IcosahedronGeometry, SphereGeometry, TorusGeometry, PlaneGeometry } from "three";

import { tone } from "../look";

type V3 = [number, number, number];
type Opt = { at?: V3; rot?: V3; scale?: V3; glow?: number };

/** Collects simple solids into one coloured mesh, so each part of the world is a single draw call. */
export class Kit {
  private p: number[] = []; private n: number[] = []; private c: number[] = []; private e: number[] = []; private i: number[] = [];
  private base = new Matrix4();

  /** Moves everything added after this call. */
  origin(at: V3, rotY = 0) { this.base.compose(new Vector3(...at), new Quaternion().setFromEuler(new Euler(0, rotY, 0)), new Vector3(1, 1, 1)); return this; }

  add(g: BufferGeometry, color: string, { at = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1], glow = 0 }: Opt = {}) {
    const m = new Matrix4().compose(new Vector3(...at), new Quaternion().setFromEuler(new Euler(...rot)), new Vector3(...scale)).premultiply(this.base);
    const h = g.clone().applyMatrix4(m);
    const P = h.getAttribute("position"), N = h.getAttribute("normal"), k = this.p.length / 3;
    const col = new Color(tone(color));
    for (let q = 0; q < P.count; q++) {
      this.p.push(P.getX(q), P.getY(q), P.getZ(q)); this.n.push(N.getX(q), N.getY(q), N.getZ(q));
      this.c.push(col.r, col.g, col.b); this.e.push(glow);
    }
    const idx = h.getIndex();
    if (idx) for (let q = 0; q < idx.count; q++) this.i.push(k + idx.getX(q));
    else for (let q = 0; q < P.count; q++) this.i.push(k + q);
    h.dispose(); g.dispose();
    return this;
  }
  box(w: number, h: number, d: number, color: string, o?: Opt) { return this.add(new BoxGeometry(w, h, d), color, o); }
  cyl(r0: number, r1: number, h: number, color: string, o?: Opt, seg = 10) { return this.add(new CylinderGeometry(r0, r1, h, seg), color, o); }
  ball(r: number, color: string, o?: Opt) { return this.add(new SphereGeometry(r, 12, 9), color, o); }
  rock(r: number, color: string, o?: Opt) { return this.add(new IcosahedronGeometry(r, 0), color, o); }
  ring(r: number, t: number, color: string, o?: Opt) { return this.add(new TorusGeometry(r, t, 8, 28), color, o); }
  plane(w: number, h: number, color: string, o?: Opt) { return this.add(new PlaneGeometry(w, h), color, o); }

  /** A bar between two points. */
  beam(a: V3, b: V3, r: number, color: string, glow = 0) {
    const A = new Vector3(...a), B = new Vector3(...b), d = B.clone().sub(A), l = d.length();
    const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize());
    const e = new Euler().setFromQuaternion(q);
    const c = A.add(B).multiplyScalar(0.5);
    return this.add(new CylinderGeometry(r, r, l, 6), color, { at: [c.x, c.y, c.z], rot: [e.x, e.y, e.z], glow });
  }
  build() {
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(new Float32Array(this.p), 3));
    g.setAttribute("normal", new BufferAttribute(new Float32Array(this.n), 3));
    g.setAttribute("tint", new BufferAttribute(new Float32Array(this.c), 3));
    g.setAttribute("glow", new BufferAttribute(new Float32Array(this.e), 1));
    g.setIndex(this.i);
    return g;
  }
}

/** Small deterministic random, so the landscape is the same for everyone. */
export const seeded = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
