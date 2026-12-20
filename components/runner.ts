/**
 * A small procedural runner drawn on a canvas: head with headband, torso, a bag on the back,
 * and arms and legs that swing through a real run cycle. Call draw() with a phase that grows
 * as the runner moves, so it runs while you scroll and breathes in place when you stop.
 */
export class RunnerFigure {
  private ctx: CanvasRenderingContext2D;
  private size: number;

  constructor(private canvas: HTMLCanvasElement, size = 72) {
    this.size = size;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    this.ctx = canvas.getContext("2d")!;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /**
   * @param phase run-cycle angle in radians (2π = one full stride)
   * @param speed 0 = standing, 1 = full sprint; blends the pose
   * @param facing 1 = right, -1 = left
   */
  draw(phase: number, speed: number, facing: 1 | -1, t: number) {
    const g = this.ctx;
    const s = this.size;
    g.clearRect(0, 0, s, s);
    g.save();
    g.translate(s / 2, s / 2);
    g.scale(facing * (s / 72), s / 72);

    const k = Math.min(1, speed);
    const bob = Math.abs(Math.sin(phase)) * 3 * k + Math.sin(t / 500) * 0.6 * (1 - k);
    const lean = 0.22 * k;

    // limb angles (radians from straight down), blended between idle and run
    const thighA = Math.sin(phase) * 0.85 * k;
    const thighB = Math.sin(phase + Math.PI) * 0.85 * k;
    const kneeA = (0.25 + Math.max(0, -Math.cos(phase)) * 1.5) * k + 0.05;
    const kneeB = (0.25 + Math.max(0, -Math.cos(phase + Math.PI)) * 1.5) * k + 0.05;
    const armA = Math.sin(phase + Math.PI) * 0.9 * k + 0.1;
    const armB = Math.sin(phase) * 0.9 * k + 0.1;

    const hip = { x: 0, y: 6 - bob };
    const neck = { x: Math.sin(lean) * 18, y: hip.y - Math.cos(lean) * 18 };

    const seg = (x: number, y: number, a: number, len: number) => ({ x: x + Math.sin(a) * len, y: y + Math.cos(a) * len });
    const limb = (ox: number, oy: number, a1: number, a2: number, l1: number, l2: number, back: boolean) => {
      const j = seg(ox, oy, a1, l1);
      const e = seg(j.x, j.y, back ? a1 - a2 : a1 + a2, l2);
      g.beginPath();
      g.moveTo(ox, oy);
      g.lineTo(j.x, j.y);
      g.lineTo(e.x, e.y);
      g.stroke();
      return e;
    };

    g.lineCap = "round";
    g.lineJoin = "round";
    g.shadowColor = "rgba(255,138,61,0.9)";
    g.shadowBlur = 10;

    // far limbs (dimmer)
    g.strokeStyle = "rgba(246,236,217,0.55)";
    g.lineWidth = 4.2;
    limb(hip.x, hip.y, thighB, kneeB, 11, 11, true);
    limb(neck.x, neck.y + 2, armB, 1.3 * k + 0.3, 8, 8, false);

    // bag on the back
    g.fillStyle = "#ff8a3d";
    g.save();
    g.translate((hip.x + neck.x) / 2 - 5, (hip.y + neck.y) / 2 - 2);
    g.rotate(lean);
    g.beginPath();
    g.roundRect(-4, -7, 7, 12, 2.5);
    g.fill();
    g.restore();

    // torso
    g.strokeStyle = "#f6ecd9";
    g.lineWidth = 5.5;
    g.beginPath();
    g.moveTo(hip.x, hip.y);
    g.lineTo(neck.x, neck.y);
    g.stroke();

    // near limbs
    g.lineWidth = 4.6;
    limb(hip.x, hip.y, thighA, kneeA, 11, 11, true);
    limb(neck.x, neck.y + 2, armA, 1.3 * k + 0.3, 8, 8, false);

    // head and headband
    const head = { x: neck.x + Math.sin(lean) * 7, y: neck.y - 7 };
    g.fillStyle = "#f6ecd9";
    g.beginPath();
    g.arc(head.x, head.y, 5.6, 0, Math.PI * 2);
    g.fill();
    g.shadowBlur = 0;
    g.strokeStyle = "#ff5a2b";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(head.x - 5.4, head.y - 1.5);
    g.lineTo(head.x + 5.4, head.y - 1.5);
    g.stroke();
    // headband tail flutters behind
    g.beginPath();
    g.moveTo(head.x - 5, head.y - 1.5);
    g.quadraticCurveTo(head.x - 10, head.y - 3 + Math.sin(t / 90) * 2 * k, head.x - 14, head.y + Math.sin(t / 70) * 2.5 * k);
    g.stroke();

    g.restore();
  }
}

/** Little sparks that fall off the runner's feet. Uses a few DOM nodes, removed after their animation. */
export function spark(layer: HTMLElement, x: number, y: number) {
  const el = document.createElement("i");
  el.className = "spark";
  const dx = (Math.random() - 0.5) * 30;
  const dy = Math.random() * 18 + 6;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.style.setProperty("--dx", `${dx}px`);
  el.style.setProperty("--dy", `${dy}px`);
  layer.appendChild(el);
  setTimeout(() => el.remove(), 800);
}
