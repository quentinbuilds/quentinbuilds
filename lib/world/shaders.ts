/** Shared GLSL: one sky, one light model, so ground, water, landmarks and runner all agree. */
export const COMMON = /* glsl */ `
  precision highp float;
  uniform vec3 uPale, uDisk, uLampCol, uCloud, uTop, uMid, uLow, uGlow, uSun, uSky, uGround, uDir;
  uniform float uGlowAmt, uSunY, uLamp, uKey, uStars, uTime, uDrift;
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  // The ground repeats every kilometre, so the runner can loop on the start line without a seam.
  float tile(vec2 p, float per) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    float a = mod(i.x, per), b = mod(i.x + 1., per);
    return mix(mix(hash(vec2(a, i.y)), hash(vec2(b, i.y)), f.x), mix(hash(vec2(a, i.y + 1.)), hash(vec2(b, i.y + 1.)), f.x), f.y);
  }
  float fbm(vec2 p) { return noise(p) * .55 + noise(p * 2.1 + 3.) * .3 + noise(p * 4.3 + 7.) * .15; }
  vec3 sunAt() { return normalize(vec3(.13, uSunY, -1.)); }
  vec3 skyColor(vec3 d, bool reflected) {
    float e = abs(d.y);
    vec3 c = mix(uLow, uMid, smoothstep(0., .17, e));
    c = mix(c, uTop, smoothstep(.12, .62, e));
    vec3 s = sunAt();
    float az = max(dot(normalize(d.xz + 1e-5), normalize(s.xz)), 0.);
    // blue turns to pale cream before it turns to orange, so the two never meet as purple
    c = mix(c, uPale, clamp(exp(-e * mix(20., 9., smoothstep(.3, 1.1, uKey))) * pow(az, 5.) * uGlowAmt * .62, 0., 1.));
    c = mix(c, uGlow, clamp(exp(-e * mix(36., 12., smoothstep(.3, 1.1, uKey))) * pow(az, 6.) * uGlowAmt, 0., 1.));
    // long, thin clouds low over the water, lit from below
    float a = atan(d.x, -d.z);
    float cl = fbm(vec2(a * 5. + uTime * .004, e * 34.));
    float band = smoothstep(.02, .07, e) * (1. - smoothstep(.2, .42, e));
    c = mix(c, mix(uCloud, uGlow * 1.05, exp(-e * mix(24., 9., smoothstep(.3, 1.1, uKey))) * pow(az, 3.)), smoothstep(.54, .78, cl) * band * .75);
    if (!reflected) {
      float sd = distance(d, s);
      c = mix(c, uDisk, smoothstep(.075, .068, sd));
      c += uGlow * exp(-sd * 6.) * .35 * smoothstep(-.1, .06, uSunY);
      vec2 g = floor(vec2(a * 130., d.y * 130.));
      c += vec3(1., .96, .85) * step(.9965, hash(g)) * uStars * smoothstep(.2, .5, e) * (.5 + .5 * sin(uTime * 2. + hash(g + 4.) * 40.));
    }
    return c;
  }
  vec3 lampLight(vec3 w, vec3 n) {
    vec3 l = vec3(mod(w.x + 6., 12.) - 6., w.y - 4.7, w.z + 2.3);
    float d2 = dot(l, l);
    return uLampCol * uLamp * 6.4 / (1. + d2 * .16) * max(dot(n, -normalize(l)) * .85 + .15, 0.) * step(0., 4.9 - w.y);
  }
  vec3 shade(vec3 c, vec3 n, vec3 w) {
    vec3 amb = mix(uGround, uSky, n.y * .5 + .5) * .95;
    return c * (amb + uSun * uKey * max(dot(n, uDir), 0.) * 1.5 + lampLight(w, n));
  }
  vec3 fog(vec3 c, vec3 w) {
    vec3 v = w - cameraPosition; float d = length(v);
    vec3 h = skyColor(normalize(vec3(v.x, max(v.y, 0.) + d * .02, v.z)), true);
    return mix(c, h, 1. - exp(-max(d - 26., 0.) * .0075));
  }
  vec4 finish(vec3 c) { return vec4(pow(clamp(c, 0., 1.), vec3(1. / 2.2)), 1.); }
`;

export const solidVert = /* glsl */ `
  attribute vec3 tint; attribute float glow;
  varying vec3 vN, vW, vC; varying float vG;
  void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = mat3(modelMatrix) * normal; vC = tint; vG = glow; gl_Position = projectionMatrix * viewMatrix * w; }`;
export const solidFrag = COMMON + /* glsl */ `
  varying vec3 vN, vW, vC; varying float vG;
  void main() { vec3 c = shade(vC, normalize(vN), vW); c = mix(c, vC * 1.15, vG); gl_FragColor = finish(fog(c, vW)); }`;

export const screenVert = /* glsl */ `
  varying vec2 vU; varying vec3 vW;
  void main() { vU = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
export const screenFrag = COMMON + /* glsl */ `
  uniform sampler2D uMap; uniform vec3 uTint; uniform float uCut, uLit;
  varying vec2 vU; varying vec3 vW;
  void main() {
    vec4 t = texture2D(uMap, vU); if (t.a < uCut) discard;
    vec3 c = pow(t.rgb, vec3(2.2)) * uTint;
    c = mix(shade(c, vec3(0., .35, .94), vW), c, uLit);
    gl_FragColor = finish(fog(c, vW));
  }`;

export const skyVert = /* glsl */ `
  uniform mat4 uInvView, uInvProj; varying vec3 vD;
  void main() { gl_Position = vec4(position.xy, 1., 1.); vec4 v = uInvProj * vec4(position.xy, 1., 1.); vD = mat3(uInvView) * (v.xyz / v.w); }`;
export const skyFrag = COMMON + /* glsl */ `varying vec3 vD; void main() { vec3 d = normalize(vD); d.y = max(d.y, 0.); gl_FragColor = finish(skyColor(d, false)); }`;

export const planeVert = /* glsl */ `
  varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
export const groundFrag = COMMON + /* glsl */ `
  varying vec3 vW;
  uniform vec4 uFeet[12]; uniform vec3 uGrassA, uGrassB, uSand, uTar;
  void main() {
    vec2 p = vW.xz;
    float shore = -7.4 + 1.9 * tile(vec2(p.x / 12., 3.), 4.) + .6 * tile(p / 1.2, 40.);
    if (p.y < shore) discard;
    float n = tile(p * vec2(.9375, 1.6), 45.), m = tile(p * vec2(1. / 6., .3), 8.) * .6 + tile(p * vec2(1. / 3., .62) + vec2(0., 5.), 16.) * .4;
    vec3 grass = mix(uGrassA, uGrassB, m) * (.65 + .7 * n);
    grass = mix(grass, uSand, smoothstep(shore + 2.2, shore + .5, p.y));
    float road = smoothstep(1.78, 1.70, abs(p.y + .1));
    vec3 tar = uTar * (.88 + .24 * tile(p * 9., 432.));
    float edge = smoothstep(.055, .03, abs(abs(p.y + .1) - 1.52));
    float dash = smoothstep(.06, .035, abs(p.y + 1.02)) * step(.5, fract(p.x / 3.));
    tar = mix(tar, vec3(.95, .86, .68), max(edge, dash) * .9);
    vec3 c = mix(grass, tar, road);
    vec3 N = normalize(vec3((n - .5) * .5 * (1. - road), 1., 0.));
    c = shade(c, N, vW);
    float sh = 0.;
    for (int i = 0; i < 12; i++) { vec2 q = (p - uFeet[i].xy) / vec2(.5, .19); sh = max(sh, exp(-dot(q, q)) * uFeet[i].z); }
    c *= 1. - .74 * sh;
    gl_FragColor = finish(fog(c, vW));
  }`;
export const seaFrag = COMMON + /* glsl */ `
  varying vec3 vW; uniform vec3 uSea; uniform float uSeaAmt;
  void main() {
    vec3 v = normalize(vW - cameraPosition);
    float dist = length(vW - cameraPosition);
    float k = 1. / (1. + dist * .012);
    vec2 p = (vW.xz + vec2(uDrift, 0.)) * vec2(.22, .5);
    float a = fbm(p + vec2(uTime * .16, uTime * .1)), b = fbm(p * 1.7 + vec2(-uTime * .13, uTime * .2) + 9.);
    vec3 n = normalize(vec3((a - .5) * .5 * k, 1., (b - .5) * .55 * k));
    vec3 r = reflect(v, n); r.y = abs(r.y);
    float f = pow(1. - max(dot(-v, n), 0.), 3.);
    vec3 c = mix(mix(uTop * .6, uSea * (.7 + .6 * a), uSeaAmt), skyColor(r, true), (.5 + .48 * f) * (1. - .82 * uSeaAmt));
    vec3 s = sunAt(); s.y = max(s.y, .03);
    float gl = pow(max(dot(normalize(vec3(r.x, r.y * .35, r.z)), normalize(vec3(s.x, s.y * .35, s.z))), 0.), 240.);
    c += mix(uGlow, uDisk, .3) * gl * smoothstep(.42, .62, a) * (.55 + uKey * .8) * 1.5;
    gl_FragColor = finish(mix(c, uLow, (1. - exp(-dist * .0016)) * (1. - .7 * uSeaAmt)));
  }`;

// ---------------------------------------------------------------- characters

export const quadVert = /* glsl */ `varying vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`;

/** Picks, for every character cell, the glyph whose shape is closest to the picture in that cell. */
export const matchFrag = (count: number, ramp: number) => /* glsl */ `
  precision highp float;
  uniform sampler2D uWorld; uniform vec2 uGrid; uniform vec3 uShape[${count * 2}];
  varying vec2 vUv;
  float L(vec2 o) { return dot(texture2D(uWorld, (floor(vUv * uGrid) + o) / uGrid).rgb, vec3(.3, .55, .15)); }
  void main() {
    vec3 l = vec3(L(vec2(.25, .833)), L(vec2(.25, .5)), L(vec2(.25, .167)));
    vec3 r = vec3(L(vec2(.75, .833)), L(vec2(.75, .5)), L(vec2(.75, .167)));
    float m = (l.x + l.y + l.z + r.x + r.y + r.z) / 6.;
    float base = .07 + m * .62 + (fract(sin(dot(floor(vUv * uGrid), vec2(12.98, 78.23))) * 43758.5) - .5) * .13;
    l = clamp(base + (l - m) * 3.4, 0., 1.); r = clamp(base + (r - m) * 3.4, 0., 1.);
    float best = 1e9; int id = 0;
    for (int i = 0; i < ${count}; i++) {
      vec3 a = uShape[i * 2] - l, b = uShape[i * 2 + 1] - r;
      float d = dot(a, a) + dot(b, b);
      if (d < best) { best = d; id = i; }
    }
    float busy = max(max(max(abs(l.x - l.y), abs(l.y - l.z)), max(abs(r.x - r.y), abs(r.y - r.z))), max(max(abs(l.x - r.x), abs(l.y - r.y)), abs(l.z - r.z)));
    if (busy < .16) id = int(clamp(floor(base * 1.12 * ${ramp}.), 1., ${ramp - 1}.));
    gl_FragColor = vec4((float(id) + .5) / 255., m, busy, 1.);
  }`;

export const paintFrag = (count: number) => /* glsl */ `
  precision highp float;
  uniform sampler2D uWorld, uCells, uAtlas;
  uniform vec2 uGrid, uPx, uOrigin; uniform float uTime, uIntro, uLens, uAspect, uFlat;
  uniform vec2 uMouse; uniform vec4 uCalm; uniform vec4 uCalmCol;
  uniform vec3 uIntroA, uIntroB;
  varying vec2 vUv;
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  void main() {
    vec2 g = vUv * uGrid, c = floor(g), f = fract(g), mid = (c + .5) / uGrid;
    float h = hash(c);
    vec4 cell = texture2D(uCells, mid);
    float id = floor(cell.r * 255.);
    // a few cells are restless
    float tick = floor(uTime * 7. + h * 20.);
    if (hash(c + tick) > .9965) id = floor(hash(c + tick + 3.) * ${count}.);
    vec3 col = texture2D(uWorld, mid, 1.5).rgb;
    float ink = texture2D(uAtlas, vec2((id + f.x) / ${count}., f.y)).r;

    // the calm area behind text: the picture softens and the characters fade out
    vec2 q = (vUv - uCalm.xy) / max(uCalm.zw, vec2(1e-4));
    float calm = uCalmCol.a * (1. - smoothstep(.55, 1.25, length(q * q * q * q) > 0. ? pow(dot(q * q * q * q, vec2(1.)), .125) * .5 + .5 * length(q) : 0.));
    vec3 soft = texture2D(uWorld, vUv).rgb;
    float amt = (.55 + .45 * smoothstep(.02, .3, cell.b)) * (1. - calm * .85);
    vec3 under = mix(col, soft, .72);
    vec3 a = mix(under * (1. - .24 * amt), min(col * (1. + .36 * amt) + .05 * amt, 1.), ink);
    a = mix(a, uCalmCol.rgb, calm * .62);

    // near the pointer the cells develop into a clear picture
    float d = length((mid - uMouse) * vec2(uAspect, 1.));
    float clear = step(d + (h - .5) * .075, uLens) * step(.001, uLens);
    vec3 pic = min(soft * 1.06 + .01, 1.);
    a = mix(a, pic, max(clear, uFlat));

    // first paint: cells switch on along the route
    float w = uIntro * 1.6 - mid.x * .45 - h * .15;
    float on = smoothstep(0., .02, w);
    float hot = on * (1. - smoothstep(0., .22, w));
    float ink2 = texture2D(uAtlas, vec2((floor(hash(c + tick) * ${count}.) + f.x) / ${count}., f.y)).r;
    a = mix(uIntroA, a, on);
    a = mix(a, mix(uIntroA, uIntroB, ink2), hot);
    gl_FragColor = vec4(a, 1.);
  }`;
