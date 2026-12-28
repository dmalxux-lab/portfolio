/*! Liquid Glass UI sweepPage, github.com/bilalgursen/liquid-glass
Includes Distortion Waves, Copyright (c) 2026 Jakub Antalik, libraries.dev/waves; glimm, Noman Ijaz, glimm.dev;
Glisse, github.com/0kzh/glisse; Liquid Glass Studio, github.com/iyinchao/liquid-glass-studio;
github.com/unzoid/liquid-glass; github.com/Glass-HQ/liquid-glass. All MIT.

MIT License

Copyright (c) 2026 Bilal Abdullah Gürşen

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
function Jn(n,e,{omega:r,zeta:l},o){let c=n.x-e;if(l>.9995){let i=n.v+r*c,f=Math.exp(-r*o);n.x=e+(c+i*o)*f,n.v=(n.v-r*i*o)*f}else{let i=r*Math.sqrt(1-l*l),f=(n.v+l*r*c)/i,x=Math.exp(-l*r*o),g=Math.cos(i*o),y=Math.sin(i*o),R=(c*g+f*y)*x;n.x=e+R,n.v=x*i*(f*g-c*y)-l*r*R}let h=Math.max(1,Math.abs(e)),b=Math.abs(n.x-e)<5e-4*h&&Math.abs(n.v)<.005*h;return b&&(n.x=e,n.v=0),!b}var Qn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},ve={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},ir={...Qn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},es={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},To={...Qn,stack:3.5,hold:.5},Tl={...ir,stack:To.stack,hold:To.hold},et={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42};var _e={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Ht={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function ts(n){return Ht.on?Math.min(Math.max(Ht.reach*n,Ht.reachMin),Math.max(Ht.reachMin,Ht.reachMax)):0}var or=new WeakSet;function Ro(n,e,r=.55){return e>0?Math.sign(n)*e*(1-1/(Math.abs(n)*r/e+1)):0}var So=(n,e,r)=>n+(e-n)*r,z=(n,e=0,r=1)=>Math.max(e,Math.min(r,n)),Ma=(n,e,r)=>{let l=z((r-n)/(e-n));return l*l*(3-2*l)};var ns=n=>!!n&&n!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(n)&&!/\/\s*0\)$/.test(n);function Ln(n){for(let e=n;e;e=e.parentElement){let r=getComputedStyle(e).backgroundColor;if(ns(r))return r}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var as=120,ko=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],rs=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,os=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,is=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform vec2 uAt;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
uniform vec4 uCorners, uFieldCorners;
#ifdef DROPS
uniform vec3 uDrop;
uniform vec4 uDrops[4];
uniform float uDropCount;
#endif
uniform float uNever;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform vec4 uBlobLine;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
#ifdef BEND
uniform vec2 uRadial;
uniform vec4 uBezel;
#else
const vec2 uRadial = vec2(0.0);
const vec4 uBezel = vec4(0.0);
#endif
uniform float uBezelShine;
#ifdef FACE
#ifdef TAB
uniform vec4 uTab;
#else
const vec4 uTab = vec4(0.0, 0.0, 1.0, 0.0);
#endif
uniform vec4 uFace, uFaceBend, uFaceLight, uFaceCast;
uniform float uFaceAim;
uniform vec3 uFaceMore;
uniform vec4 uFaceTint;
uniform vec2 uFaceMade;
uniform vec4 uFrame;
uniform vec2 uFrameOn;
uniform vec3 uKept;
uniform highp sampler2DArray uKeptPic;
#endif
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLook;
uniform sampler2D uFrostPic;
#ifdef PASS
uniform vec4 uFrostPass;
#else
const vec4 uFrostPass = vec4(0.0);
#endif
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
uniform float uNearFade;
out vec4 outColor;

vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
#ifdef FACE
float tabProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}
float faceCover(float d, float px) {
  return 1.0 - smoothstep(-0.8 * px, 0.8 * px, d);
}
float faceLine(float d, float width, float px) {
  float line = 7.0 * (faceCover(d - width * 0.173, px) + faceCover(d - width * 0.827, px)) + 16.0 * faceCover(d - width * 0.5, px);
  return max(line / 30.0 - faceCover(d, px), 0.0);
}
float faceEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  return 0.5 * (1.0 + sign(x) * (1.0 - 1.0 / (t2 * t2)));
}
float faceLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 faceFinish(vec3 seen, vec2 n, float d, float px, vec2 light, float follow) {
  if (d <= -18.0 || follow < 0.0) return seen;
  float depth = max(-d, 0.0);
  vec2 from = normalize(mix(vec2(0.0, -1.0), uLightDir, follow) + vec2(1e-4, 0.0));
  float facing = follow > 0.0 ? dot(n, from) : -n.y;
  float flank = 1.0 - abs(facing);
  float bump = depth < 7.0 ? smoothstep(0.0, 7.0, depth) : 1.0 - smoothstep(7.0, 18.0, depth);
  seen *= 1.0 - 0.019 * (max(facing, 0.0) * bump + flank * (1.0 - smoothstep(5.0, 17.0, depth)));
  float shine = abs(facing * facing * facing);
  shine *= mix(1.0, facing > 0.0 ? 2.8 : 0.6, follow);
  seen += (1.0 - seen) * light.y * shine * max(1.0 - depth / 6.0, 0.0);
  return min(seen + light.x * shine * faceLine(-d, 1.02, px) / max(faceCover(d, px), 1e-4), vec3(1.0));
}
float faceHairline(vec3 page, vec2 n, float d, float px, vec2 dark) {
  return faceLine(d, 0.85, px) * min(dark.x * mix(dark.y, 1.0, 1.0 - abs(n.y)) / max(faceLuma(page), 0.35), 0.9);
}
vec3 tabField(vec2 p, vec2 h) {
  float r = min(h.x, h.y);
  vec2 v = p - clamp(p, r - h, h - r);
  float l = length(v);
  return vec3(l > 1e-4 ? v / l : vec2(0.0, -1.0), l - r);
}
vec2 tabUv(vec2 p) {
  return toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx * uFaceCast.w);
}
vec3 tabSeen(vec2 p, vec2 h) {
  vec3 f = tabField(p, h);
  if (f.z >= 0.0) return backdrop(tabUv(p), 0.0);
  float within = -f.z;
  float size = 2.0 * min(h.x, h.y);
  float inner = min(60.0, 0.15 * size) * uTab.x * tabProfile(within, min(0.1 * size, 20.0) * uTab.x);
  float below = 9.0 * uTab.y * tabProfile(within + inner, 36.0);
  vec3 ground = backdrop(tabUv(p + f.xy * (below * uTab.x - inner)), 0.0);
  float material = 0.2 * size * uTab.x * tabProfile(within, 0.16 * size);
  float content = 17.5 * uTab.x * tabProfile(within + material, 11.2);
  vec4 label = textureLod(uFront, tabUv((p - f.xy * (material + content)) / max(uTab.z, 1e-3)), 0.0);
  label.rgb = min(label.rgb + label.a * uTab.w * 0.62 * max(ground - 0.06, 0.0), vec3(label.a));
  return label.rgb + ground * (1.0 - label.a);
}
vec3 tabLens(vec2 p) {
  vec2 h = uHalf / (uCssPx * uFaceCast.w);
  float px = uDevicePx / (uCssPx * uFaceCast.w);
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float depth = max(-f.z, 0.0);
  vec3 seen = tabSeen(p, h);
  if (depth < 14.0) {
    vec2 way = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n * (2.0 * min(h.x, h.y) * uTab.x / 57.0);
    vec3 w1 = tabSeen(p + way, h);
    vec3 c1 = tabSeen(p - way, h);
    vec3 w2 = tabSeen(p + 2.0 * way, h);
    vec3 c2 = tabSeen(p - 2.0 * way, h);
    vec3 w3 = tabSeen(p + 3.0 * way, h);
    vec3 c3 = tabSeen(p - 3.0 * way, h);
    vec3 parted = vec3(
      (w1.r + 2.0 * w2.r + 3.0 * w3.r) / 6.0,
      (3.0 * seen.g + 2.0 * (w1.g + c1.g) + w2.g + c2.g) / 9.0,
      (c1.b + 2.0 * c2.b + 3.0 * c3.b) / 6.0);
    seen = mix(seen, parted, (1.0 - depth / 14.0) * smoothstep(0.0, px, depth) * uTab.x);
  }
  return seen;
}
vec4 tabFace(vec2 p) {
  vec2 h = uHalf / uCssPx;
  float px = uDevicePx / uCssPx;
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float d = f.z;
  float cover = faceCover(d, px);
  float dark = 0.0;
  if (cover < 1.0) {
    float sigma = mix(1.0, 3.0, uTab.x);
    float drop = tabField(p - vec2(0.0, 8.0), h).z;
    dark = 0.1 * uTab.x * (faceEdge((drop + 4.0) / sigma) - faceEdge(drop / sigma));
    dark += min((1.45 + 0.6 * abs(n.y)) * faceHairline(backdrop(toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx), 0.0), n, d, px, uFaceLight.zw), 0.95) * uTab.x * (1.0 - dark);
  }
  if (cover <= 0.0) return vec4(0.0, 0.0, 0.0, dark);
  vec3 seen = tabLens(p / uFaceCast.w);
  float depth = max(-d, 0.0);
  float weight = uTab.x * (1.0 - smoothstep(0.16, 0.4, depth / min(h.x, h.y)));
  if (weight > 0.0) {
    vec3 lit = faceFinish(seen, n, d, px, uFaceLight.xy, uFaceAim);
    lit *= 1.0 - min(faceLine(-d, px * 0.9, px) / max(cover, 1e-4), 1.0) * mix(0.16, 0.07 * (1.0 - abs(n.y)), uTab.w);
    seen = mix(seen, lit, weight);
  }
  return vec4(seen * cover, cover + dark * (1.0 - cover));
}
#endif
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
#ifdef FACE
vec2 squircleTurn(float s, float psi) {
  float from = 1.5707963 - 0.7853982 * s;
  if (s < 1e-3 || psi <= from) return vec2(1.0, 0.0);
  float span = 1.5707963 + atan(s) - from;
  float root = sqrt(1.0 + s * s);
  float m1 = s * root * span;
  float k1 = s * s * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
  float k2 = s * s * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
  float u = clamp((psi - from) / span, 0.0, 1.0);
  float v = 1.0 - u;
  float bump = u * u * v * v;
  float bumps = 2.0 * u * v * v - 2.0 * u * u * v;
  float at = 1.0 + u * u * ((3.0 - 2.0 * u) * (root - 1.0) + (u - 1.0) * m1) + k1 * bump + k2 * bump * u;
  float slope = u * (6.0 * v * (root - 1.0) + (3.0 * u - 2.0) * m1) + k1 * bumps + k2 * (bumps * u + bump);
  return vec2(at, slope / span);
}
float squircle(vec2 p, vec2 b, float r, float much) {
  r = min(r, min(b.x, b.y));
  vec2 q = abs(p) - b + r;
  float edge = max(q.x, q.y) - r;
  if (r < 1e-3) return edge;
  vec2 s = clamp(b / r - 1.0, 0.0, 0.8125 * much);
  float span = length(q);
  if (span < 1e-4 || q.y < -s.y * q.x || q.x < -s.x * q.y) return edge;
  float phi = atan(q.y, q.x);
  bool top = phi > 0.7853982;
  vec2 turn = squircleTurn(top ? s.x : s.y, top ? phi : 1.5707963 - phi);
  float slope = turn.y / turn.x;
  return max((span - r * turn.x) * inversesqrt(1.0 + slope * slope), edge);
}
#endif
float bodyRect(vec2 p, vec4 r) {
#ifdef FACE
  if (uFaceMade.y > 0.0) return squircle(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z), uFaceMade.y);
#endif
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
#ifdef DROPS
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
#endif
  return body;
}
float blobRect(vec2 p) {
#ifdef FACE
  if (uFrameOn.y > 0.0) return squircle(p - uBlob.xy, uBlob.zw, uBlobShape.x, 1.0);
#endif
  return roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x);
}
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
float selfShape(vec2 p) {
  float s = bodyShape(p);
#ifdef BLOB
  if (uBlobShape.y <= 0.0) return s;
  return melt(blobRect(p), s, blobSoft(p));
#else
  return s;
#endif
}
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
float shape(vec2 p) {
  float s = selfShape(p);
#if defined(NEAR) || defined(BLOB)
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
#else
  if (uNever > 0.0) s = min(s, length(p) - uNever);
#endif
  return s;
}
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
#ifdef BLOB
  if (uBlobShape.y > 0.0) f = melt(blobRect(p), f, blobSoft(p));
#endif
#ifdef NEAR
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
#endif
  return f;
}
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, (gl_FragCoord.xy - uAt) * uFrostPass.zw).rgb;
}

#ifdef FACE
vec4 spelled(float x) {
  highp uint bits = floatBitsToUint(x);
  return vec4(uvec4(bits, bits >> 8, bits >> 16, bits >> 24) & 255u) / 255.0;
}
float kept(int colour) {
  highp uvec4 b = uvec4(texelFetch(uKeptPic, ivec3(ivec2(gl_FragCoord.xy - uAt - uKept.yz), colour), 0) * 255.0 + 0.5);
  return uintBitsToFloat(b.x | b.y << 8 | b.z << 16 | b.w << 24);
}
vec3 faceFrost(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += pow(max(backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod), vec3(0.0)), vec3(uFaceBend.w)) * w;
    total += w;
  }
  return pow(sum / total, vec3(1.0 / uFaceBend.w));
}
vec3 faceGlass(vec3 frost, vec2 local, vec2 n, float d) {
  float px = uDevicePx / uCssPx;
  float dist = d / uCssPx;
  float within = max(-dist, 0.0);
  float halfMin = min(uHalf.x, uHalf.y) / uCssPx;
  float luma = faceLuma(frost);
  float most = max(max(frost.r, frost.g), frost.b);
  float chroma = most - min(min(frost.r, frost.g), frost.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  vec3 seen = uFace.x > 0.0 ? clamp(vec3(uFace.x + luma * (uFace.y - uFace.z * luma)) + (frost - luma) * saturation, 0.0, 1.0) : frost;
  if (within < 1.0 && uFace.x > 0.0) {
    float outer = max(16.0, halfMin * 0.5) * tabProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, faceFrost(uCenter + local + n * outer * uCssPx, uFaceMore.y), 0.6 * (1.0 - within));
  }
  if (uFaceTint.a > 0.0) seen = mix(seen, clamp(uFaceTint.rgb * (0.75 + 0.5 * faceLuma(seen)), 0.0, 1.0), uFaceTint.a);
  vec3 lit = faceFinish(seen, n, dist, px, uFaceLight.xy, uFaceAim);
  bool crisp = uFaceMore.y <= 0.0;
  float reach = min(crisp ? 5.0 : 12.0, 0.6 * halfMin);
  if (within < reach && uFaceAim >= 0.0) {
    float wash = 1.0 - within / reach;
    vec2 edge = uCenter + local - n * d;
    vec2 ray = n * 60.0 * uCssPx;
    float soft = uFaceMore.y * 1.6;
    vec3 nearby;
    if (crisp) {
      vec2 side = vec2(-ray.y, ray.x) * 0.1;
      nearby = 0.24 * around(edge + ray * 0.24 - side, 0.0) + 0.22 * around(edge + ray * 0.4 + side, 0.0) + 0.2 * around(edge + ray * 0.57, 0.0) + 0.18 * around(edge + ray * 0.76 - side, 0.0) + 0.16 * around(edge + ray * 0.98 + side, 0.0);
    } else {
      vec3 far = around(edge + ray, soft);
      nearby = max(0.42 * around(edge + ray * 0.33, soft) + 0.34 * around(edge + ray * 0.66, soft) + 0.24 * far, 0.62 * far);
    }
    float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
    if (hue > 0.008) {
      vec3 delta = max(nearby - around(edge, soft), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      if (peak > 0.0) {
        float bevel = faceLine(-dist, 1.2, px) / max(faceCover(dist, px), 1e-4);
        vec2 off = (local - n * d - vec2(uBodyX, 0.0)) / uHalf;
        float glint = 1.0 - smoothstep(0.0, 0.75, abs(dot(off, vec2(-n.y, n.x))));
        lit += (1.0 - lit) * delta * (crisp ? 0.55 : inversesqrt(0.05 + peak)) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + (0.66 + 0.2 * glint) * bevel);
      }
    }
  }
  return lit;
}
#endif
void main() {
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = gl_FragCoord.xy - uAt;
  if (pre) fc *= uFrostPass.y;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);
#ifdef FACE
  bool faced = uFaceBend.x > 0.0;
  bool blends = faced && uFaceMore.x < 1.0;
  if (faced && uTab.x > 0.0) {
    outColor = pre ? vec4(0.0) : tabFace((local - vec2(uBodyX, 0.0)) / uCssPx);
    return;
  }
#endif

  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  float aa = max(fwidth(dist), 1e-4);
#ifdef FACE
  if (faced && !blends) aa = 0.8 * uDevicePx;
#endif
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  float cover = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
  }
#else
  if (uNever > 0.0) cover *= uNever;
#endif
  bool bare = !pre && mask * cover < 1.0;

  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float stacked = 0.0;
#ifdef NEAR
  if (bare && uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
  }
#endif
  float sh = 0.0;
  bool shaded = bare && (uShadow > 0.0 || uNearCount > 0.0);
#ifdef FACE
  if (faced && !blends) shaded = false;
#endif
  if (shaded) {
    float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
    float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
    float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
    float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
    sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));
#ifdef FACE
  if (faced && bare) {
    float shade = uFaceCast.z * (1.0 - faceEdge(caster(local - vec2(0.0, uFaceCast.x * uCssPx)) / (uFaceCast.y * uCssPx)));
    float d = dist / uCssPx;
    if (d < 2.5 && uFaceLight.z > 0.0) {
      float e = 0.5 * uCssPx;
      vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);
      shade += (1.0 - shade) * faceHairline(backdrop(toUv(uCenter + local), 0.0), n, d, uDevicePx / uCssPx, uFaceLight.zw);
    }
    outsideCol = mix(outsideCol, vec4(0.0, 0.0, 0.0, shade), uFaceMore.x);
  }
  float frameHere = uFrameOn.y > 0.0 ? max(uFrameOn.x, uBlobShape.y > 0.0 ? smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 0.0) : 0.0;
  vec2 frameOut = vec2(0.0, -1.0);
#ifdef FRAME
  if (frameHere > 0.0 && dist > -18.0 * uCssPx && dist < 2.5 * uCssPx) {
    float e = 0.5 * uCssPx;
    frameOut = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float line = frameHere * faceHairline(backdrop(toUv(uCenter + local), 0.0), frameOut, dist / uCssPx, uDevicePx / uCssPx, uFrame.zw);
    outsideCol = vec4(0.0, 0.0, 0.0, line) + outsideCol * (1.0 - line);
  }
#endif
#endif

  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  if (uNearCount > 0.0) {
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

#ifdef FACE
  vec3 faceBody = vec3(0.0);
  float faceShare = blends ? uFaceMore.x * (uBlobShape.y > 0.0 ? 1.0 - smoothstep(-2.0, uFaceMore.z, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 1.0) : 1.0;
  if (faced && faceShare > 0.0 && !(pre && blends)) {
    float e = 0.5 * uCssPx;
    vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float halfMin = min(uHalf.x, uHalf.y);
    float pull = halfMin * uFaceBend.y * tabProfile(max(-dist, 0.0), clamp(uFaceBend.x * uCssPx, uCssPx, halfMin));
    float deep = pre || blends ? 0.0 : frostDeep(dist);
    vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
    if (uKept.x > 3.5) frost = vec3(kept(0), kept(1), kept(2));
    else if (deep < 1.0) {
      vec2 at = uCenter + local;
      vec3 here = uFaceMore.y > 0.0 ? faceFrost(at - n * pull, uFaceMore.y) : backdrop(toUv(at - n * pull), 0.0);
      float parted = uFaceMade.x * pull / max(halfMin * uFaceBend.y, 1e-3);
      if (parted > 0.001) {
        vec2 red = at - n * pull * (1.0 - parted);
        vec2 blue = at - n * pull * (1.0 + parted);
        here.r = uFaceMore.y > 0.0 ? faceFrost(red, uFaceMore.y).r : backdrop(toUv(red), 0.0).r;
        here.b = uFaceMore.y > 0.0 ? faceFrost(blue, uFaceMore.y).b : backdrop(toUv(blue), 0.0).b;
      }
      frost = mix(here, frost, deep);
    }
    if (pre) {
      outColor = vec4(frost, 1.0);
      return;
    }
    if (uKept.x > 0.5 && uKept.x < 3.5) {
      outColor = spelled(uKept.x < 1.5 ? frost.r : uKept.x < 2.5 ? frost.g : frost.b);
      return;
    }
    vec3 face = faceGlass(frost * (1.0 - uFaceBend.z), local, n, dist);
    faceBody = face;
    if (uFaceAim >= 0.0) {
      float glow = glowAt;
      if (uNearCount > 0.0) glow = glow * ownLight + glowNear;
      float faceL = max(faceLuma(face), 1e-4);
      face *= pow(faceL, 1.0 / (1.0 + glow)) / faceL;
      float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
      if (uNearCount > 0.0) white = white * ownLight + lightNear;
      face = mix(face, vec3(1.0), min(white, 1.0));
#ifdef LIT
      if (!blends) {
        outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
        return;
      }
      faceBody = face;
#else
      outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
      return;
#endif
    }
  }
#endif

#ifdef LIT
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
#ifdef FACE
  if (faced && !blends) {
    glass = faceBody;
  } else if (uTab.x > 0.0) {
    glass = tabLens((local - vec2(uBodyX, 0.0)) / (uCssPx * uFaceCast.w));
  } else
#endif
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
#ifdef FACE
  if (blends && uFaceAim < 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  float mirrorShare = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }
#endif

  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
#ifdef FACE
  if (frameHere > 0.0 && dist > -18.0 * uCssPx) {
    float px = uDevicePx / uCssPx;
    float d = dist / uCssPx;
    vec3 framed = faceFinish(clamp(glass, 0.0, 1.0), frameOut, d, px, uFrame.xy, 0.0);
    if (d > -12.0) {
      float wash = 1.0 + min(d, 0.0) / 12.0;
      vec2 edge = uCenter + local - frameOut * dist;
      vec2 ray = frameOut * 24.0 * uCssPx;
      float lod = log2(max(12.0 * uCssPx * uUnit, 1.0));
      vec3 nearby = 0.4 * backdrop(toUv(edge + ray * 0.33), lod) + 0.35 * backdrop(toUv(edge + ray * 0.66), lod) + 0.25 * backdrop(toUv(edge + ray), lod);
      vec3 delta = max(nearby - backdrop(toUv(edge), lod), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
      if (peak > 0.0 && hue > 0.008) {
        float bevel = faceLine(-d, 1.2, px) / max(faceCover(d, px), 1e-4);
        framed += (1.0 - framed) * delta * inversesqrt(0.05 + peak) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + 0.76 * bevel);
      }
    }
    glass = mix(glass, framed, frameHere);
  }
  if (blends && uFaceAim >= 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  vec4 fg = texture(uFront, (gl_FragCoord.xy - uAt) / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
#endif
}
`;function ss(){let n=document.createElement("canvas"),e=n.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;let r=(t,a)=>{let u=e.createShader(t);return u?(e.shaderSource(u,a),e.compileShader(u),u):null},l=e.getExtension("KHR_parallel_shader_compile"),o=r(e.VERTEX_SHADER,rs);if(!o)return null;let c=0;e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(c),e.vertexAttribPointer(c,2,e.FLOAT,!1,0,0);let h=()=>{let t=document.createElement("canvas");return{canvas:t,ctx:t.getContext("2d")}},b=t=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},i=t=>{let a=e.createTexture();return e.bindTexture(e.TEXTURE_2D,a),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),b(t),t&&e.generateMipmap(e.TEXTURE_2D),a},f={clear:h(),face:h()},x=(t,a,u,d)=>t.tex&&t.w===a&&t.h===u?(e.bindTexture(e.TEXTURE_2D,t.tex),!1):(t.tex&&e.deleteTexture(t.tex),t.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.tex),b(d),e.texStorage2D(e.TEXTURE_2D,d?Math.floor(Math.log2(Math.max(a,u)))+1:1,e.RGBA8,a,u),t.w=a,t.h=u,!0),g=(t,a,u,d,m=u,p=f.clear)=>{let s=a.width,M=a.height;if(x(t,s,M,u)&&(d=null),d&&p.ctx){let E=Math.min(s,Math.max(p.canvas.width,d.w)),D=Math.min(M,Math.max(p.canvas.height,d.h));(p.canvas.width!==E||p.canvas.height!==D)&&(p.canvas.width=E,p.canvas.height=D),d={x:Math.min(d.x,s-E),y:Math.min(d.y,M-D),w:E,h:D};let O=p.ctx;O.globalCompositeOperation="copy",O.imageSmoothingEnabled=!1,O.drawImage(a,d.x,d.y,d.w,d.h,0,0,d.w,d.h),e.texSubImage2D(e.TEXTURE_2D,0,d.x,M-d.y-d.h,e.RGBA,e.UNSIGNED_BYTE,p.canvas)}else d=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,a);return m&&e.generateMipmap(e.TEXTURE_2D),d??null},y=h(),R=h();if(!y.ctx||!R.ctx)return null;let P=12,U=new Map,V=0,_=(t,a)=>{let u=h();return u.canvas.width=t,u.canvas.height=a,u},X=(t,a,u,d,m)=>{let p=`${t}x${a}|${u}x${d}`,s=U.get(p);if(!s){if(U.size>=P){let M="",E=1/0;for(let[O,$]of U)$.used<E&&([M,E]=[O,$.used]);let D=U.get(M);for(let O of D?[D.back,D.front]:[])O&&(O.canvas.width=O.canvas.height=0);U.delete(M)}U.set(p,s={back:_(t,a),front:null,used:0,of:m})}return u&&!s.front&&(s.front=_(u,d)),s.used=++V,s},C={most:2},T=(t,a)=>{let u=t.refraction;if(!u||t.blob?.material||z(u.blurMix??1)<1)return 0;let d=Math.max(0,u.blur??0)*Math.min(1,Math.max(.05,t.tune?.frostEdge??1))*a;return d>0?z(Math.floor(Math.log2(d*.8)-.5),0,C.most):0},N=(t,a,u)=>{let d=t.refraction;return d.tab?!0:u||t.face||t.frame||(d.blur??0)>0||t.blob||(t.droplet?.r??0)>0||t.droplets?.length||(d.radial??0)>0||(d.bezel?.depth??0)>0?!1:Math.max(d.blurCenter,d.blurEdge)+Math.log2(Math.max(t.unit*a/2.27,.001))<-.01},v=new Map,B=h();if(!B.ctx)return null;let S=[],W=new Map,q=.5,Ee=new Set,ue=.25,me=2,ee=document.createElement("canvas"),J=ee.getContext("2d",{willReadFrequently:!0}),Me=t=>{if(!J)return null;let a=Math.max(1,Math.round(t.width*ue)),u=Math.max(1,Math.round(t.height*ue));return(ee.width<a||ee.height<u)&&(ee.width=Math.max(ee.width,a),ee.height=Math.max(ee.height,u)),J.globalCompositeOperation="copy",J.imageSmoothingQuality="high",J.drawImage(t,0,0,t.width,t.height,0,0,a,u),J.getImageData(0,0,a,u).data},j=(t,a)=>{if(t.length!==a.length)return!0;for(let u=0;u<t.length;u++)if(Math.abs(t[u]-a[u])>me)return!0;return!1},fe,ne=()=>{if(fe!==void 0)return fe;fe=null;let t=r(e.FRAGMENT_SHADER,os),a=e.createProgram(),u=e.createFramebuffer();return!t||!a||!u?null:(e.attachShader(a,o),e.attachShader(a,t),e.bindAttribLocation(a,c,"a"),e.linkProgram(a),fe={program:a,at:null,fbo:u,sure:!1})},ge=()=>{let t=ne();if(!t||t.sure)return!!t;if(e.getProgramParameter(t.program,e.LINK_STATUS)){e.useProgram(t.program),e.uniform1i(e.getUniformLocation(t.program,"uWas"),4),e.uniform1i(e.getUniformLocation(t.program,"uNext"),5),t.at=e.getUniformLocation(t.program,"uMix");let a={tex:null,w:0,h:0};e.activeTexture(e.TEXTURE5),x(a,1,1,!1),e.bindFramebuffer(e.FRAMEBUFFER,t.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a.tex,0),t.sure=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;for(let u of[e.TEXTURE4,e.TEXTURE5])e.activeTexture(u),e.bindTexture(e.TEXTURE_2D,ae.front);t.sure&&(e.viewport(0,0,1,1),e.drawArrays(e.TRIANGLES,0,3)),e.deleteTexture(a.tex),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(Ot?.program??null)}return t.sure||(fe=null),t.sure},de=t=>{[t.pic,t.next]=[t.next,t.pic],t.since=0},Y=(t,a)=>{if(!ge())return de(t);let u=fe;e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,t.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,t.next.tex),e.activeTexture(e.TEXTURE2),x(t.pic,t.w,t.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,u.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.pic.tex,0),e.viewport(0,0,t.w,t.h),e.useProgram(u.program),e.uniform4f(u.at,t.dx,t.dy,a,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(Ot?.program??null),e.generateMipmap(e.TEXTURE_2D)},L=400,be=2e3,pe=!1,xe=!1,ae={back:i(!0),front:i(!1)};for(let t of[e.TEXTURE1,e.TEXTURE2,e.TEXTURE3])e.activeTexture(t),e.bindTexture(e.TEXTURE_2D,ae.front);let Le=e.createTexture();e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,Le),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,1,1,3),e.activeTexture(e.TEXTURE0);let we=120,nt={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let je={area:15e4,sigma:5,texel:2.5,most:3},le={tex:null,fbo:null,w:0,h:0,broken:!1},K=(t,a)=>{if(le.broken)return!1;if(le.tex&&le.w>=t&&le.h>=a)return!0;let u=Math.max(le.w,t),d=Math.max(le.h,a);le.tex&&e.deleteTexture(le.tex),le.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,le.tex),b(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,u,d);let m=!le.fbo;return le.fbo??=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,le.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,le.tex,0),m&&(le.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE),e.bindFramebuffer(e.FRAMEBUFFER,null),le.w=u,le.h=d,!le.broken},Z={face:1,tab:2,frame:4,bend:8,pass:16,drops:32,blob:64,near:128,lit:256},Pe=["FACE","TAB","FRAME","BEND","PASS","DROPS","BLOB","NEAR","LIT"],Be=511,bt=Z.face|Z.tab|Z.frame,at=t=>l?t|(t&bt?Z.face:Z.lit)|(t&Z.frame?Z.lit:0)|(t&Z.bend?Z.pass:0):t&bt?Be:Be&~bt,xt=Z.drops|Z.blob|Z.near,Ze=new Map,We=new Map,Ot=null,rt=t=>{let a=0;for(;t;t&=t-1)a++;return a},dt=t=>{let a=Ze.get(t);if(a)return a;let u=r(e.FRAGMENT_SHADER,is.replace(`
`,`
${Pe.map((p,s)=>t&1<<s?`#define ${p}
`:"").join("")}`)),d=e.createProgram();if(!u||!d)return;e.attachShader(d,o),e.attachShader(d,u),e.bindAttribLocation(d,c,"a"),e.linkProgram(d);let m={parts:t,started:d,shader:u};return Ze.set(t,m),m},$t=t=>!l||!!e.getProgramParameter(t,l.COMPLETION_STATUS_KHR),ot=t=>t.ready!==void 0||$t(t.started),Lt=t=>{if(t.ready!==void 0)return t.ready;if(!e.getProgramParameter(t.started,e.LINK_STATUS))return e.isContextLost()||console.warn("[liquid-glass] shader failed to compile",[o,t.shader].map(u=>e.getShaderInfoLog(u)).join(" ")),t.ready=null;We.clear();let a=t.started;return e.useProgram(a),e.uniform1i(e.getUniformLocation(a,"uBack"),0),e.uniform1i(e.getUniformLocation(a,"uFront"),1),e.uniform1i(e.getUniformLocation(a,"uAround"),2),e.uniform1i(e.getUniformLocation(a,"uFrostPic"),3),e.uniform1i(e.getUniformLocation(a,"uKeptPic"),6),Ot=t.ready={program:a,at:new Map,held:new Map,frostPassAt:e.getUniformLocation(a,"uFrostPass"),frostPassHeld:0,keptAt:e.getUniformLocation(a,"uKept"),reads:!1,origin:e.getUniformLocation(a,"uAt"),warm:!1}},He=(t,a)=>{let u,d=1/0;for(let m of Ze.values()){if((m.parts&t)!==t||(m.parts^t)&Z.face||!a(m))continue;let p=16*rt(m.parts&~t&xt)+rt(m.parts&~t);p<d&&([u,d]=[m,p])}return u},it=t=>(t.sync&&e.getSyncParameter(t.sync,e.SYNC_STATUS)===e.SIGNALED&&(e.deleteSync(t.sync),t.sync=null,We.clear()),t.ready===null||!!t.ready?.warm&&!t.sync),st=t=>{let a=We.get(t);if(a)return a;let u=He(t,m=>!!m.ready&&it(m))??He(t,m=>!!m.ready);for(;!u?.ready&&(u=He(t,m=>m.ready===void 0&&$t(m.started))??He(t,m=>m.ready===void 0)??(Ze.has(t)?void 0:dt(t)),!!u);)Lt(u);let d=u?.ready??(t&bt?st(at(t&~bt)):null);return d&&(We.set(t,d),l&&oa(t)),d},vt=t=>{Ot!==t&&(Ot=t,e.useProgram(t.program))},wt=(t,a)=>{let u=t.refraction,d=u&&!t.blob?.material?Math.max(0,u.blur??0)*Math.min(1,Math.max(.05,t.tune?.frostEdge??1))*a:0,m=d>=je.sigma&&4*t.hx*t.hy*a*a>=je.area?Math.min(je.most,Math.floor(d/je.texel)):0;return m>=2?m:0},yt=(t,a,u)=>{let d=t.refraction,m=0;t.face&&(m|=Z.face),d?.tab&&(m|=Z.tab),t.frame&&(m|=Z.frame);let p=t.face?.bezel??0,s=p>0&&(t.face?.share??1)>=1;return!(s&&t.face?.kitLight===void 0)&&!(p>0&&(d?.tab?.lift??0)>0)&&(m|=Z.lit),!s&&((d?.radial??0)>0||(d?.bezel?.depth??0)>0)&&(m|=Z.bend),u&&(m|=Z.pass),((t.droplet?.r??0)>0||t.droplets?.length)&&(m|=Z.drops),t.blob&&(m|=Z.blob),a&&(m|=Z.near),at(m)},Pt=[Be,Be&~bt],hn=new Set,nn=!1,ht=[],lt={wait:100,calm:1e3,most:4e3,last:2e3,tries:30,load:3e3},Et=0,Q=!1,H=t=>!!He(t,a=>a.ready!==null&&!(a.parts&~t&xt)),se=t=>{let a=Lt(t);if(a){vt(a);for(let u of[e.TEXTURE2,e.TEXTURE1,e.TEXTURE0])e.activeTexture(u),e.bindTexture(e.TEXTURE_2D,ae.front);e.viewport(0,0,1,1),e.drawArrays(e.TRIANGLES,0,3),t.sync=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),a.warm=!0,We.clear()}},te=0,ye=0,De=t=>{let{pointerType:a,buttons:u}=t;t.type==="pointermove"&&a==="mouse"&&!u?ye=performance.now():te=performance.now()},Re=["pointermove","pointerdown","touchmove","wheel","scroll","keydown"],oe=t=>{for(let a of Re)t?window.addEventListener(a,De,{passive:!0,capture:!0}):window.removeEventListener(a,De,{capture:!0})},ie=t=>Pt.includes(t.parts),ke=0,Mt=()=>{let t=[...Ze.values()].filter(a=>a.sync||a.ready!==null&&!a.ready?.warm&&(ke<lt.tries||!ie(a)));return t.find(a=>a.sync)??t.find(a=>!ie(a)&&ot(a))??t.find(a=>!ie(a))??t[0]},an=()=>l?Pt.filter(t=>!Ze.has(t)):[],Bt=()=>[...Je.keys()].some(t=>t.visible),rn=!1,Ua=()=>!!document.getAnimations?.().some(t=>t.playState==="running"&&t.playbackRate!==0),In,mn=0,Sr=0,kr=!1,pn=()=>{if(Dt||Bt())return;if(Et){if(!Q||!ht.length)return;clearTimeout(Et)}Et=0;let t=Mt();if(t!==In&&([In,mn]=[t,performance.now()]),kr!==!!t&&oe(kr=!!t),!t&&!ht.length&&!an().length)return;let a=()=>{if(Et=0,Dt)return oe(!1);if(Bt())return;if(document.hidden)return document.addEventListener("visibilitychange",pn,{once:!0});fe&&!fe.sure&&$t(fe.program)&&ge();let d=an();if(ht.length){for(let m of ht.splice(0))H(m)||dt(m);e.flush()}else if(d.length&&[...Ze.values()].every(ot))d.forEach(dt),e.flush();else{let m=performance.now(),p=Mt();if(p?.sync)it(p);else if(p&&ot(p)){Sr||=m;let s=m-(ie(p)?Math.max(te,ye):te)>lt.calm;s&&m-mn>lt.calm&&!sn&&!Ua()?se(p):ie(p)?ke+=s?1:0:(s&&m-mn>lt.most||!Fr()&&m-Sr<lt.load&&!sn&&m-te>lt.wait)&&se(p)}}pn()};Q=!ht.length&&!!t&&ie(t)&&!t.sync&&ot(t);let u=lt.calm+Math.max(te,ye,mn)-performance.now();Et=window.setTimeout(()=>{Q=!1,typeof requestIdleCallback=="function"?requestIdleCallback(a,{timeout:1e3}):a()},Q?u>0?u+lt.wait:lt.last:lt.wait)},oa=t=>{!ht.includes(t)&&!H(t)&&ht.push(t),pn()},Cr=t=>at(t.reduce((a,u)=>a|Z[u],0)),ia=(t=["face","tab","lit"],a=!1)=>{let u=Cr(t);if(a)return oa(u);hn.add(u),!nn&&(nn=!0,queueMicrotask(()=>{nn=!1;let d=[...hn];if(hn.clear(),!Dt){for(let m of[Z.face,0]){let p=d.filter(M=>(M&Z.face)===m),s=p.reduce((M,E)=>M|E,0);p.length&&!He(s,M=>M.ready!==null)&&dt(s)}ve.fade>0&&ne(),e.flush(),l&&d.forEach(oa),pn()}}))},Ga={most:2e4,after:5e3},Je=new Map,Wn=new Map,_a=!1,Xn=!1,Ar=t=>{t.type==="pointerdown"&&(_a=!0);let a=t.target;if(a instanceof Node&&[...Je.keys()].some(u=>Qe(u)?.contains(a))&&(Xn=!0,Ae()),_a&&!Je.size)for(let u of["pointerdown","keydown"])window.removeEventListener(u,Ar,{capture:!0})};for(let t of["pointerdown","keydown"])window.addEventListener(t,Ar,{passive:!0,capture:!0});let Fr=()=>_a||navigator.userActivation?.hasBeenActive!==!1,yi=t=>{if(!l||Fr()||t.parts?.includes("frame"))return!1;let a=performance.getEntriesByType("navigation")[0];return!a?.loadEventEnd||performance.now()-a.loadEventEnd<Ga.after},sa=t=>He(t,a=>!!a.ready&&it(a))??He(t,a=>a.ready!==null),za=t=>Je.get(t)?.need??Cr(t.parts),Na=t=>{let a=sa(t);return!!a&&!it(a)},Lr=()=>[...Je.keys()].some(t=>t.visible&&Na(za(t))),Ei=(t,a)=>{let u=Je.get(t);return!u||!t.visible?!1:(u.since||=a||1,!Xn&&(Na(za(t))||Lr())&&a-u.since<Ga.most?!0:(Je.delete(t),Wn.set(t,u),Bt()||pn(),!1))},Mi=(t,a)=>{let u=Wn.get(t);return!u||(Wn.delete(t),Xn||performance.now()-u.since>=Ga.most)||(!sa(a)&&dt(a)&&e.flush(),!Na(a)&&!Lr())?!1:(u.need=a,Je.set(t,u),t.dirty=!0,Ae(),!0)},Ti=({at:t,program:a},u)=>(t.has(u)||t.set(u,e.getUniformLocation(a,u)),t.get(u)??null),mt=[],Vt=[],Hn=[],k=(t,a,u,d,m)=>{Vt.push(t),Hn.push(u===void 0?1:d===void 0?2:m===void 0?3:4),mt.push(a,u??0,d??0,m??0)},Ri=t=>{let{held:a}=t;for(let u=0;u<Vt.length;u++){let d=u*4,m=mt[d],p=mt[d+1],s=mt[d+2],M=mt[d+3],E=a.get(Vt[u]);if(E&&E[0]===m&&E[1]===p&&E[2]===s&&E[3]===M)continue;E?[E[0],E[1],E[2],E[3]]=[m,p,s,M]:a.set(Vt[u],E=[m,p,s,M]);let D=Ti(t,Vt[u]);D&&(Hn[u]===1?e.uniform1f(D,m):Hn[u]===2?e.uniform2f(D,m,p):Hn[u]===3?e.uniform3f(D,m,p,s):e.uniform4f(D,m,p,s,M))}},la=new WeakMap,ut=new Set,St={step:256,most:2e6,side:2048,patience:12,rest:1e3,fit:64,spare:1/3},gn=[],Ve={x:0,y:0,row:0},ua=[],ca=0,Oa=0,Yt=null,fa=!1,Ia=!1,Wa=t=>{t.canvas.shows={}},qn=()=>{for(let{v:t,x:a,y:u,w:d,h:m,only:p}of gn){delete t.canvas.settle,Wa(t),t.ctx.clearRect(0,0,d,m);for(let s of p)t.ctx.drawImage(n,a+s.x,n.height-u-m+s.y,s.w,s.h,s.x,s.y,s.w,s.h)}gn.length=0,Ve.x=Ve.y=Ve.row=0},Xa=(t,a)=>{fa||=t>n.width||a>n.height,n.width!==t&&(n.width=t),n.height!==a&&(n.height=a)},on=(t,a=St.step)=>Math.ceil(t/a)*a,da=(t,a)=>Xa(Math.max(n.width,on(t)),Math.max(n.height,on(a))),Ha=(t,a=1,u=n.width,d=St.step)=>{let m=0,p=u;for(let D=0;D<t.length;D+=2)m+=t[D]*t[D+1]*a,p=Math.max(p,t[D]);p=on(Math.max(p,Math.min(St.side,Math.sqrt(m))),d);let s=0,M=0,E=0;for(let D=0;D<t.length*a;D+=2){let O=D%t.length;s+t[O]>p&&(M+=E,s=E=0),s+=t[O],E=Math.max(E,t[O+1])}return{w:p,h:Math.min(M+E,St.side,Math.floor(St.most/p/d)*d)}},Si=()=>{let t=[...ut].filter(d=>d.visible&&la.get(d)?.clear===!1).map(({canvas:d})=>({w:d.width,h:d.height,b:d.getBoundingClientRect()})),a=[],u=0;for(;t.length;){let d=t.splice(-1),m=0;for(let{w:p,h:s,b:M}of d){m+=p*s;for(let E=t.length;E--;){let D=t[E].b;D.left<M.right&&D.right>M.left&&D.top<M.bottom&&D.bottom>M.top&&d.push(...t.splice(E,1))}}m<=u||(u=m,a=d.flatMap(({w:p,h:s})=>[p+p%2,s+s%2]))}return a},ki=(t,a)=>{let u=t+t%2,d=a+a%2;if(ua.push(u,d),Ve.x+u>n.width&&(Ve.y+=Ve.row,Ve.x=Ve.row=0),u>n.width||Ve.y+d>n.height){if(gn.length&&(qn(),++ca>1&&!pe)){let{w:p,h:s}=Ha(ua,2);da(p,s)}Ve.x=Ve.y=Ve.row=0,da(u,d)}gn.length||e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR]);let m={x:Ve.x,y:Ve.y};return Ve.x+=u,Ve.row=Math.max(Ve.row,d),m},Ci=t=>{qn(),ca&&t&&(Yt=Ha(ua)),fa&&!t&&(Ia=!0),fa=!1,Oa=ca?Oa+1:0,Yt&&Oa>=St.patience&&(da(Yt.w,Yt.h),Yt=null),ca=ua.length=0},qa=0,Ai=()=>{if(qa=0,Dt||sn)return;let t=2,a=2,u=new Set;for(let{canvas:d}of ut)t=Math.max(t,d.width),a=Math.max(a,d.height),u.add(`${d.width}x${d.height}`);if(Ia&&ut.size){let d=Ha(Si(),1,t,St.fit),m=on(Math.max(a,d.h),St.fit);(!(d.w<=n.width&&m<=n.height)||d.w*m<n.width*n.height*(1-St.spare))&&Xa(d.w,m)}else Yt&&da(Yt.w,Yt.h);Yt=null,Ia=fa=!1,(!ut.size||n.width*n.height>St.most&&on(t)*on(a)<=St.most)&&Xa(on(t),on(a));for(let[d,m]of U)if(!u.has(m.of)){for(let p of[m.back,m.front])p&&(p.canvas.width=p.canvas.height=0);U.delete(d)}for(let[d,m]of v)la.get(d)?.clear&&(e.deleteTexture(m.back.tex),e.deleteTexture(m.front.tex),v.delete(d));for(let d of bn.keys())Ja(d);for(let d of W.values())if(!d.since)for(let m of[d.was,d.next])e.deleteTexture(m.tex),m.tex=null,m.w=m.h=0;if(!ut.size){for(let d of[f.clear,f.face,B])d.canvas.width=d.canvas.height=1;ee.width=ee.height=1,le.tex&&e.deleteTexture(le.tex),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,ae.front),le.tex=null,le.w=le.h=0}},Pr=()=>{qa||(qa=window.setTimeout(Ai,St.rest))},Br=window.matchMedia("(prefers-reduced-motion: reduce)"),Dt=!1,$a=document.createElement("canvas");$a.width=$a.height=1;let $n=$a.getContext("2d",{willReadFrequently:!0}),Fi=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ha=new Map,Li=t=>{if(!$n)return[1,1,1,1];let a=Fi.test(t)&&!/currentcolor/i.test(t),u=a?ha.get(t):void 0;if(u)return[u[0],u[1],u[2],u[3]];let d=document.createElement("span");d.style.color=t,document.body.appendChild(d);let m=getComputedStyle(d).color;d.remove(),$n.clearRect(0,0,1,1),$n.fillStyle=m,$n.fillRect(0,0,1,1);let[p,s,M,E]=$n.getImageData(0,0,1,1).data;return a&&(ha.size>400&&ha.clear(),ha.set(t,[p/255,s/255,M/255,E/255])),[p/255,s/255,M/255,E/255]},Ce={x:0,y:0,active:!1,moved:!1,slid:!1,mix:0},Ue={x:0,y:0,over:null,id:-1},kt=new Map,Va=!1,Qe=t=>t.canvas.parentElement,Dr=t=>!!t.blob&&Math.abs(Ue.x-(t.sx-t.bodyX+t.blob.x))<=t.blob.hx&&Math.abs(Ue.y-(t.sy+t.blob.y))<=t.blob.hy,Ur=(t,a)=>{if((Math.abs(Ue.x-a.sx)>a.hx||Math.abs(Ue.y-a.sy)>a.hy)&&!Dr(a))return!1;if(a.free)return!0;let u=Qe(t);return!!u&&Ue.over instanceof Node&&u.contains(Ue.over)&&!u.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Pi=t=>{let a=Qe(t);for(let[u,d]of kt){let m=Qe(u);if(u!==t&&!d.free&&u.visible&&a&&m&&m!==a&&a.contains(m)&&Ur(u,d))return!1}return!0},Bi=t=>{let a=kt.get(t);return!a||t.follows||a.free||a.lent||a.press||a.key||Ce.mix>0||W.get(t)?.due?!1:!(Ue.over instanceof Node&&Qe(t)?.contains(Ue.over))},Di=(t,a,u)=>{let d=kt.get(t);if(!d)return!1;let m=d.press||d.key,p=et.on&&m?et.press:0;if(u){let s=d.glow.x!==p;return d.glow.x=p,d.glow.v=0,s}return Jn(d.glow,p,m?{omega:2*Math.PI/Math.max(et.rise,.01),zeta:z(1-et.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(et.fade,.01),zeta:1},a)},Gr=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Kt=new Map,ma=(t,a=!1)=>{if(a)return{...ma(t),...es};if(t<=0)return Qn;if(t>=1)return ir;let u={...Qn};for(let d of Object.keys(u))u[d]=So(Qn[d],ir[d],t);return u},Vn=(t,a,u,d,m,p=!1,s=!1)=>{let M=Qe(t);if(!M)return null;let E=Kt.get(t);E||Kt.set(t,E={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let D=M.getBoundingClientRect();E.glow.x<.08&&(E.spread.x=E.spread.v=0),E.x=a===void 0?0:z(a-(D.left+D.width/2),-D.width/2,D.width/2),E.y=u===void 0?0:z(u-(D.top+D.height/2),-D.height/2,D.height/2),E.choice=!!d,E.halo=p,E.brief=s,E.height=(d??m??M).offsetHeight,E.small=d?0:1-Ma(2,2.4,(m??M).offsetWidth/Math.max(E.height,1));let O=ma(E.small,E.brief),$=t.button===!0?1:t.flash??1;return E.level=Math.min(Math.max(E.glow.x,0)+(d?O.select:$),O.stack*$),E.hold=O.hold,Ae(),E},Ui=(t,a,u)=>{let d=Kt.get(t);if(!d)return!1;if(u){let D=d.glow.x!==0;return d.glow.x=d.glow.v=d.spread.x=d.spread.v=d.hold=0,D}let m=d.by!==-1||d.key||d.hold>0,p=d.hold>0;d.hold=Math.max(0,d.hold-a);let s=ma(d.small,d.brief),M=Jn(d.glow,m?d.level:0,{omega:m?s.riseSpeed:s.fadeSpeed,zeta:1},a),E=Jn(d.spread,m||d.glow.x>.004?1:0,{omega:s.spreadSpeed,zeta:1},a);return p||M||E&&d.glow.x>.004},_r=t=>{let a=Kt.get(t);if(!a||a.glow.x<=.004)return;let u=ma(a.small,a.brief),d=Math.max(.5,t.grow??1),m=z(a.spread.x),p=a.choice?u.selectReach+u.selectSpread*m:u.reach+u.spread*m;return{x:a.x/d,y:a.y/d,r:a.height*p,amount:Math.max(0,a.glow.x)*u.amount,blob:1,halo:a.halo?{around:"body",amount:u.halo}:void 0}},It=new Map,zr=t=>{let a=It.get(t);return a||It.set(t,a={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),a},Nr=(t,a)=>{let u=t.getBoundingClientRect();return{x:u.left+u.width/2-a.x.x,y:u.top+u.height/2-a.y.x}},Or=(t,a)=>{a.by=null,t.held=!1},Gi=(t,a,u)=>{let d=It.get(t);if(!d&&t.grow===void 0)return!1;let m=Qe(t);if(!m)return!1;let p=d??zr(t);p.by&&(t.pull!==!0||!_e.on)&&Or(t,p);let s=1,M=1,E=!1;if(u)p.x.x=p.x.v=p.y.x=p.y.v=p.driftX=p.driftY=0;else if(p.by||p.x.x!==0||p.y.x!==0||p.x.v!==0||p.y.v!==0||p.driftX!==0||p.driftY!==0){let re=Math.max(m.offsetWidth,1),Oe=Math.max(m.offsetHeight,1),Se=Math.max(re,Oe),Ge=Se<=_e.smallUntil,Ut=0,ct=0,Te=p.by;if(Te){let he=Nr(m,p),Wt=Ge?Te.nowX-Te.x-(he.x-Te.cx):Te.nowX-z(Te.nowX,he.x-re/2,he.x+re/2),An=Ge?Te.nowY-Te.y-(he.y-Te.cy):Te.nowY-z(Te.nowY,he.y-Oe/2,he.y+Oe/2),ln=Ge?_e.smallReach+_e.smallReachPerPx*Se:Math.min(_e.reachMax,_e.reach+_e.reachPerPx*Se);Ut=Ro(Wt,ln,_e.resistance),ct=Ro(An,ln,_e.resistance),a>0&&(p.driftX+=((he.x-Te.lastX)/a-p.driftX)*Math.min(1,a*_e.driftIn),p.driftY+=((he.y-Te.lastY)/a-p.driftY)*Math.min(1,a*_e.driftIn)),Te.lastX=he.x,Te.lastY=he.y}else p.driftX=Math.abs(p.driftX)<1?0:p.driftX*Math.exp(-a*_e.driftOut),p.driftY=Math.abs(p.driftY)<1?0:p.driftY*Math.exp(-a*_e.driftOut);let Ye=Te?{omega:2*Math.PI/(_e.follow+_e.followPerPx*Te.size),zeta:1}:{omega:2*Math.PI/_e.release,zeta:1-_e.releaseBounce},Xe=Jn(p.x,Ut,Ye,a),Gt=Jn(p.y,ct,Ye,a),Rt=Ge?_e.smallStretchMax:_e.stretchMax,jt=(he,Wt,An)=>Math.min(Rt,_e.stretch*Math.abs(he.x)/Wt+_e.stretchPerSpeed*Math.abs(he.v)+_e.stretchPerDrift*Math.abs(An)),xn=jt(p.x,re,p.driftX),ft=jt(p.y,Oe,p.driftY);s=(1+xn)/Math.sqrt(1+ft),M=(1+ft)/Math.sqrt(1+xn),E=!!Te||Xe||Gt||p.driftX!==0||p.driftY!==0}let D=Math.abs(p.x.x)>.01||Math.abs(p.y.x)>.01,O=`${p.x.x.toFixed(3)}px`,$=`${p.y.x.toFixed(3)}px`,F=D?p.own?`calc(${p.own[0]} + ${O}) calc(${p.own[1]??"0px"} + ${$})`:`${O} ${$}`:"",G=t.grow??1,A=Math.abs(s-1)<1e-4&&Math.abs(M-1)<1e-4,I=A?G===1?"":G.toFixed(4):`${(G*s).toFixed(5)} ${(G*M).toFixed(5)}`;(F!==p.moved||I!==p.scaled)&&(E=!0),F!==p.moved&&(m.style.translate=p.moved=F),I!==p.scaled&&(m.style.scale=p.scaled=I);let ce=t.pulled??(t.pulled={x:0,y:0,sx:1,sy:1});return ce.x=D?p.x.x:0,ce.y=D?p.y.x:0,ce.sx=A?1:s,ce.sy=A?1:M,E},Ya=t=>{let a=Ce.x-t.screenX,u=Ce.y-t.screenY,d=Math.hypot(a,u),m=t.cursorLight||t.face?.follow?Ce.mix:0;return{aim:m>0&&d>.5?Math.round(Math.atan2(u,a)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:m}},Ir=(t,a)=>{let u=et.on&&a.pointerLight!==!1?z(t.glow.x):0;if(u<=0)return null;let d=.2126*a.surface[0]+.7152*a.surface[1]+.0722*a.surface[2],m=t.onBlob&&t.blob?Math.max(t.blob.hx,t.blob.hy):Math.max(a.hx,a.hy),p=z(et.size*2*m,et.sizeMin,Math.max(et.sizeMin,et.sizeMax));return[t.x,t.y,p,u*z(So(et.strengthDark,et.strength,Ma(.25,.6,d)))]},pa=4,ga=Array.from({length:pa},(t,a)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(u=>`${u}[${a}]`)),_i=Array.from({length:pa},(t,a)=>`uNearPair[${a}]`),Cn=ga[0].length*4+2,Ka=t=>t.refraction?t.strength*Math.max(0,t.tune?.mirror??1)*z((1-(t.face?.kitLight??t.refraction.frost))/.4):0,zi=t=>{let a=t.reflection?z(t.reflection.height*ve.reach,ve.reachMin,Math.max(ve.reachMin,ve.reachMax)):0;return{deep:Math.max(.01,ve.depth)*Math.max(1,Math.min(t.hx,t.hy,a||1/0)),reach:Ka(t)>0&&t.reflection?a:0,soft:Math.max(0,ve.soft)*a}},Wr=28,Xr=new Set,Ct=new Map,ja=new Set,ba=!1,Ni=(t,a)=>{let u=Qe(t);if(!u||!a||a.width<2||a.height<2)return null;let d=a.scale&&a.scale>0?a.scale:1,m=Math.max(0,Math.min(a.radius,a.hx-.5,a.hy-.5)),p=a.refraction?(a.band??0)*a.unit:0;return{v:t,m:a,host:u,g:d,sx:a.screenX,sy:a.screenY,x:a.screenX+a.bodyX*d,y:a.screenY,hx:Math.max(a.hx,.5*a.unit)*d,hy:Math.max(a.hy,.5*a.unit)*d,r:m*d,fr:Math.min(Math.max(m,p),Math.max(0,Math.min(a.hx,a.hy)-.5))*d,rest:as*a.unit*d,du:a.unit*d}},Hr=t=>t.dialog===void 0?t.dialog=t.host.closest('dialog, [role="dialog"], [role="alertdialog"]'):t.dialog,qr=t=>Number.parseInt(getComputedStyle(t).zIndex)||0,Oi=(t,a,u,d,m)=>{let p=1/t.du,s=a.m,M=s.refraction,E=s.border?Math.max(0,s.borderWidth??1):0,D=s.border??s.color;m.push((a.x-t.sx)*p,(a.y-t.sy)*p,a.hx*p,a.hy*p),m.push(a.r*p,a.fr*p,Math.max(u*p,.001),Math.max(s.bevel,2)*a.du*p),m.push(s.color[0],s.color[1],s.color[2],M?z(M.frost):0),m.push(D[0],D[1],D[2],E>0?z(s.borderAlpha??1):0),m.push((M?.refract??0)*a.du*p,M?1:0,E*a.g*p,Ya(s).aim),m.push(s.shadow*s.strength,s.shadowSoftness*a.du*p,s.shadowOffset*a.du*p,a.du*p);let O=zi(s),$=Ka(t.m);m.push(O.deep*a.g*p,O.reach*a.g*p,O.soft*a.g*p,$>0?Ka(s)/$:0);let F=s.glow??_r(a.v);F?m.push((a.sx+F.x*a.g-t.sx)*p,(a.sy+F.y*a.g-t.sy)*p,F.r*a.g*p,Math.max(0,F.amount)):m.push(0,0,1,0);let G=kt.get(a.v),A=G?Ir(G,s):null;A?m.push((a.sx+A[0]*a.g-t.sx)*p,(a.sy+A[1]*a.g-t.sy)*p,A[2]*a.g*p,A[3]):m.push(0,0,1,0);let[I,ce]=[qr(t.host),qr(a.host)];m.push((I!==ce?ce>I:t.host.compareDocumentPosition(a.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,d)},Ii=t=>{let a=[],u=new Set;for(let s of ut){if(s.button!==!0||!s.visible)continue;u.add(s);let M=t.get(s);M===void 0&&t.set(s,M=s.lens(!1));let E=Ni(s,M);E&&a.push(E)}ja=u;let d=new Set,m=new Set,p=new Set;for(let s of a){let M=[];for(let G of a){if(G===s)continue;let A=ts(Math.min(s.rest,G.rest));if(A<=0)continue;let I=Math.max(Math.abs(G.x-s.x)-s.hx-G.hx,Math.abs(G.y-s.y)-s.hy-G.hy);if(I>=Math.max(A,Wr)||Hr(s)!==Hr(G)||s.host.contains(G.host)||G.host.contains(s.host))continue;if(I<Wr){let re=yt(s.m,!0,!1);Xr.has(re)||(Xr.add(re),oa(re))}let ce=A*(1-Ma(.5,1,I/A));ce>.05&&M.push({b:G,gap:I,k:ce,join:(1-Ma(A/4,A/2,I))*z(Ht.light)})}M.sort((G,A)=>G.gap-A.gap);let E=M.length?Je.get(s.v):void 0;E&&(E.need=yt(s.m,!0,wt(s.m,Math.min(window.devicePixelRatio||1,2))>0),!sa(E.need)&&dt(E.need)&&e.flush());let D=[],O=[];for(let{b:G,k:A,join:I}of M.slice(0,pa))Oi(s,G,A,I,D),O.push(G.host);let $=Ct.get(s.v);(($?.length??0)!==D.length||D.some((G,A)=>G!==$[A]))&&d.add(s.v),D.length?(Ct.set(s.v,D),p.add(s.v)):Ct.delete(s.v);let F=s.v.near??[];(F.length!==O.length||O.some(G=>!F.includes(G)))&&(s.v.near=O.length?O:void 0,m.add(s.v))}for(let s of[...Ct.keys()])p.has(s)||(Ct.delete(s),d.add(s));return{changed:d,regrouped:m}},Za={grain:32,most:.85},Wi=(t,a,u,d,m,p)=>{let s=a.refraction;if(!s?.part||p||s.tab||(s.blur??0)>0||(s.radial??0)>0||s.bezel&&s.bezel.depth>0||s.magnify<=-1||a.blob||a.droplet&&a.droplet.r>0||a.droplets?.length||t.button===!0&&Ht.on&&Ct.get(t)?.length)return null;let M=a.unit,E=s.magnify>=0?1:1/(1+s.magnify),D=Math.max(a.hx,M/2)+2,O=Math.max(a.hy,M/2)+2,$=Math.abs(s.refract)*(1+.35*Math.abs(s.dispersion))*M,F=Math.log2(Math.max(M*u/2.27,.001)),G=Math.max(s.blurCenter,s.blurEdge)+F;if(a.face){let Ge=Math.max(0,a.face.frost??0);$=Math.max($,Math.max(16,Math.min(D,O)/2)+2.5*Ge),G=Math.max(G,Math.log2(Math.max(Ge*.8*u,1))-.5,Math.max(F,0)+1.4)}let A=2**(Math.ceil(Math.max(G,0))+2)+4,I=(Ge,Ut,ct)=>{let Te=Math.max(0,Math.floor(z(Ge*u,0,ct)-A)),Ye=Math.min(ct,Math.ceil(z(Ut*u,0,ct)+A)),Xe=Math.min(ct,Math.ceil((Ye-Te)/Za.grain)*Za.grain);return[Math.max(0,Math.min(Te,ct-Xe)),Xe]},[ce,re]=I(a.cx+Math.min(0,E*(a.bodyX-D))-$,a.cx+Math.max(0,E*(a.bodyX+D))+$,d),[Oe,Se]=I(a.cy-E*O-$,a.cy+E*O+$,m);return re*Se<Za.most*d*m?{x:ce,y:Oe,w:re,h:Se}:null},Xi=(t,a)=>!t||!!a&&t.x<=a.x&&t.y<=a.y&&t.x+t.w>=a.x+a.w&&t.y+t.h>=a.y+a.h,Yn={pad:3,most:.85},Hi=(t,a,u,d,m,p)=>{if(m||p||t.blob||t.droplet&&t.droplet.r>0||t.droplets?.length)return null;let s=t.unit,M=Math.max(t.hx/s,.5),E=Math.max(t.hy/s,.5),D=M,O=E,$=E;if(t.face){let Se=(2.6*t.face.shadow.sigma+t.face.shadow.y+3)/s;D=M+Se,O=E+Se,$=E+Se}if((!t.face||(t.face.share??1)<1)&&t.shadow*t.strength>0){let Se=t.shadowSoftness,Ge=t.shadowOffset;if(!(Se>0)||!Number.isFinite(Ge))return null;D=Math.max(D,M+1.5*Se),O=Math.max(O,E+Math.max(0,Se-Ge,1.5*Se-1.6*Ge)),$=Math.max($,E+Math.max(0,Se+Ge,1.5*Se+1.6*Ge))}let F=s*a,G=(t.cx+t.bodyX)/s,A=t.cy/s,I=Math.max(0,Math.floor((G-D)*F)-Yn.pad),ce=Math.min(u,Math.ceil((G+D)*F)+Yn.pad),re=Math.max(0,Math.floor((A-O)*F)-Yn.pad),Oe=Math.min(d,Math.ceil((A+$)*F)+Yn.pad);return ce>I&&Oe>re&&(ce-I)*(Oe-re)<Yn.most*u*d?{x:I,y:re,w:ce-I,h:Oe-re}:null},qi=(t,a,u)=>{let d=(m,p,s)=>z(Math.round(m*u),p,p+s);return t.map(m=>{let p=d(m.x,a.x,a.w),s=d(m.y,a.y,a.h);return{x:p,y:s,w:d(m.x+m.w,a.x,a.w)-p,h:d(m.y+m.h,a.y,a.h)-s}}).filter(m=>m.w>0&&m.h>0)},$r={after:3,most:25e5},bn=new Map,Vr=e.createFramebuffer(),$i=new Set(["uFaceAim","uLightDir","uLightMix","uGlow","uGlowHalo","uGlowBlob","uLight","uAroundBox","uAroundScale","uReach",...ga.flatMap(t=>t.filter(a=>/Glow|Light/.test(a)))]),Vi=new Set([...ga.flatMap(t=>t.filter(a=>/Look/.test(a)))]),Yi=t=>{if(t.length!==mt.length)return!1;for(let a=0;a<Vt.length;a++){let u=a*4;if(!(t[u]===mt[u]&&t[u+1]===mt[u+1]&&t[u+2]===mt[u+2]&&(t[u+3]===mt[u+3]||Vi.has(Vt[a])))&&!$i.has(Vt[a]))return!1}return!0},Ja=t=>{let a=bn.get(t);a&&(e.bindFramebuffer(e.FRAMEBUFFER,Vr),e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,null,0,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,Le),e.deleteTexture(a.tex),bn.delete(t))},Ki=(t,a,u,d,m,p)=>{let s=p>0||!!a.blob||(a.droplet?.r??0)>0||!!a.droplets?.length,M=Math.max(a.hx,a.unit/2),E=Math.max(a.hy,a.unit/2),D=ce=>Math.max(0,2*Math.floor(ce/2)-2),O=s?0:D((a.cx+a.bodyX-M)*u),$=s?0:D(m-(a.cy+E)*u),F=(s?d:Math.min(d,Math.ceil((a.cx+a.bodyX+M)*u)+2))-O,G=(s?m:Math.min(m,Math.ceil(m-(a.cy-E)*u)+2))-$;if(!(F>0&&G>0))return;let A=bn.get(t);if(A&&(A.w!==F||A.h!==G))Ja(t);else if(A)return A.x=O,A.y=$,A;let I=F*G;for(let ce of bn.values())I+=ce.w*ce.h;if(!(I>$r.most))return A={tex:e.createTexture(),x:O,y:$,w:F,h:G,colours:0},e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,A.tex),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,F,G,3),bn.set(t,A),A},ji=(t,a,u,d,m=!1,p=!1)=>{if(Dt)return;t.canvas.settle&&qn();let s=d!==void 0?d:t.lens(a),M=la.get(t);if(M||la.set(t,M={sent:[],box:"",still:0}),!s||s.width<2||s.height<2){M.clear||(Wa(t),t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height)),M.clear=!0,M.sent.length=0;return}if(!t.parts&&!Xn&&Bt())return Xn=t.dirty=!0,Ae();let E=Math.min(window.devicePixelRatio||1,2);if(Wn.has(t)&&Mi(t,yt(s,t.button===!0&&!!Ct.get(t)?.length,wt(s,E)>0)))return;let D=`${s.left}|${s.top}|${s.width}|${s.height}`;if(D!==M.box){M.box=D;let w=t.canvas.style;w.left=`${s.left}px`,w.top=`${s.top}px`,w.width=`${s.width}px`,w.height=`${s.height}px`}let O=Math.max(2,Math.round(s.width*E)),$=Math.max(2,Math.round(s.height*E));(t.canvas.width!==O||t.canvas.height!==$)&&(Wa(t),t.canvas.width=O,t.canvas.height=$,M.sent.length=0);let F=s.unit,G=s.refraction,A=!0,I,ce,re=!1,Oe=!!G&&G.front!==!1&&G.paint.length>1,Se=T(s,E),Ge=G?.part?Wi(t,s,E,O,$,Se):null;if(G){I=v.get(t),I||v.set(t,I={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,levels:!1,near:-1/0});let w=performance.now(),Ne=I.w===O&&I.h===$&&I.skip===Se,$e=Xi(I.held,Ge);Ce.active&&Math.abs(Ce.x-s.screenX)<=s.width/2+nt.reach&&Math.abs(Ce.y-s.screenY)<=s.height/2+nt.reach&&(I.near=w);let gt=p&&w-I.near>nt.after;if(A=!u&&Ne&&$e&&(m||gt||w-I.at<we),!A){let zt=Se?Math.max(2,Math.ceil(O/2**Se)):O,Nt=Se?Math.max(2,Math.ceil($/2**Se)):$,Ie=X(zt,Nt,Oe?O:0,Oe?$:0,`${O}x${$}`);Ie.back.ctx.setTransform(1,0,0,1,0,0),Ie.back.ctx.clearRect(0,0,zt,Nt),Se?Ie.back.ctx.setTransform(zt/s.width,0,0,Nt/s.height,0,0):Ie.back.ctx.setTransform(E,0,0,E,0,0),Oe&&Ie.front&&(Ie.front.ctx.setTransform(1,0,0,1,0,0),Ie.front.ctx.clearRect(0,0,O,$),Ie.front.ctx.setTransform(E,0,0,E,0,0));let Zn=Ne&&$e&&(!Oe||!!I.front.tex&&I.front.w===O&&I.front.h===$),En=G.paint(Ie.back.ctx,(Ie.front??R).ctx,Zn);A=(En===!1||En==="same")&&Ne&&$e,En==="same"&&(I.at=w),A||(ce=Ie,re=Oe&&!(Zn&&En==="back"),I.w=O,I.h=$,I.skip=Se,I.at=w)}}mt.length=Vt.length=Hn.length=0;let Ut=G?z((1-(s.face?.kitLight??G.frost))/.4):0,ct=s.strength*Math.max(0,s.tune?.mirror??1)*Ut,Te=!!s.face&&s.face.kitLight===void 0,Ye=Te||ct>.001?s.reflection:void 0;if(a&&s.reflection&&!Ye){let w=W.get(t);w&&(w.due=!0)}let Xe,Gt=!1,Rt,jt=-1;if(Ye){let w=W.get(t);w||(ve.fade>0&&ne(),W.set(t,w={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Rt=w;let Ne=w,$e=z(Ye.height*ve.reach,Te?84:ve.reachMin,Math.max(ve.reachMin,ve.reachMax,Te?84:0)),gt=Math.max(2,Math.ceil((s.width+2*$e)*q)),zt=Math.max(2,Math.ceil((s.height+2*$e)*q)),Nt=performance.now();if((a||Ye.live&&u||w.w!==gt||w.h!==zt||w.reach!==$e)&&(w.due=!0),!(w.due&&w.w&&t.around==="moving"&&!Ye.live)){if(w.due&&w.w&&pe&&!Ye.live&&Nt-w.at<be)w.busy=!0;else if(w.due&&w.w&&Nt-w.at<L)w.timer||(w.timer=window.setTimeout(()=>{Ne.timer=0,W.get(t)===Ne&&(t.repaint=!0,Ae())},L-(Nt-w.at)));else if(w.due){w.due=!1,(B.canvas.width!==gt||B.canvas.height!==zt)&&(B.canvas.width=gt,B.canvas.height=zt);let Ie=B.ctx;Ie.setTransform(1,0,0,1,0,0),Ie.clearRect(0,0,gt,zt),Ie.setTransform(q,0,0,q,$e*q,$e*q),Ye.paint(Ie,$e),Xe=w,w.since&&Nt-w.since>=w.over&&de(w);let Zn=Math.max(0,Ye.live?Math.min(ve.fade,L):ve.fade),En=w.pic.tex!==null&&w.w===gt&&w.h===zt&&w.reach===$e,rr=Zn>0?Me(B.canvas):null;En&&rr&&w.glance&&j(rr,w.glance)&&ne()?(Gt=!0,w.since=Nt,w.over=Zn,w.even=!!Ye.live,w.dx=(s.left-w.left)*q/gt,w.dy=-(s.top-w.top)*q/zt):En||(w.since=0),w.glance=rr,w.w=gt,w.h=zt,w.at=Nt,w.left=s.left,w.top=s.top,w.reach=$e,S.push(w),A=!1}}if(w.since){A=!1;let Ie=(Nt-w.since)/w.over;jt=Ie>=1?1:w.even?Ie:.5-.5*Math.cos(Math.PI*Ie),Ie<1&&Ee.add(t)}k("uAroundBox",(w.left-s.left-w.reach)/F,(w.top-s.top-w.reach)/F,w.w/q/F,w.h/q/F),k("uAroundScale",q*F),k("uReach",$e/F)}else k("uAroundBox",0,0,1,1),k("uAroundScale",1),k("uReach",0);k("uTextured",G?1:0),k("uRefract",G?.refract??0),k("uMag",G?.magnify??0),k("uDisp",G?.dispersion??0),k("uBlurCenter",G?.blurCenter??0),k("uBlurEdge",G?.blurEdge??0),k("uBlurShift",Math.log2(Math.max(F*E/2.27,.001))),k("uFrost",G?.frost??0),k("uBackSkip",Se),k("uFrostBlur",Math.max(0,G?.blur??0)/F),k("uFrostMix",z(G?.blurMix??1));let xn=Math.max(0,G?.radial??0);k("uRadial",xn&&xn*window.innerWidth/F,xn&&xn*window.innerHeight/F);let ft=G?.bezel&&G.bezel.depth>0?G.bezel:void 0;k("uBezel",ft?ft.depth/F:0,ft?ft.bend/F:0,ft?z(ft.zoom??1,.25,8):1,ft?Math.max(0,ft.split??0):0),k("uBezelShine",ft?z(ft.shine??0):0);let he=s.face;if(he||G?.tab||s.frame){let w=s.frame;k("uFrame",w?.shine??0,w?.sheen??0,w?.hairline??0,w?.hairlineCap??0),k("uFrameOn",z(w?.body??0),w?1:0),k("uTab",G?.tab?.lift??0,G?.tab?.size??0,G?.tab?.zoom??1,G?.tab?.dark?1:0),k("uFace",he?.lift??0,he?.gain??0,he?.curve??0,he?.saturation??0),k("uFaceBend",he?.bezel??0,he?.pull??0,z(he?.dim??0),he?.gamma??1),k("uFaceLight",he?.shine??0,he?.sheen??0,he?.hairline??0,he?.hairlineCap??0),k("uFaceMore",z(he?.share??1),Math.max(0,he?.frost??G?.blur??0)/F,Math.max(1,he?.spread??3)/F);let Ne=he?.tint;k("uFaceTint",Ne?.color[0]??0,Ne?.color[1]??0,Ne?.color[2]??0,z(Ne?.alpha??0)),k("uFaceMade",he?.split??0,he?.squircle?1:z(w?.body??0)),k("uFaceAim",he?.kitLight!==void 0?-1:(he?.follow??0)*Ya(s).mix),k("uFaceCast",he?.shadow.y??0,he?.shadow.sigma??1,he?.shadow.alpha??0,G?.tab?.px??1)}k("uCssPx",1/F),k("uSize",O,$),k("uRoom",Math.max(0,s.room?.x??0)*E,Math.max(0,s.room?.top??0)*E),k("uUnit",F*E),k("uDevicePx",1/(F*E)),k("uCenter",s.cx/F,s.cy/F),k("uHalf",Math.max(s.hx/F,.5),Math.max(s.hy/F,.5));let Wt=Math.max(0,Math.min(s.radius,s.hx-.5,s.hy-.5)/F);k("uRadius",Wt);let An=G?ft?ft.depth/F:s.band??0:0;k("uBand",An);let ln=w=>Math.min(Math.max(w,An),Math.max(0,(Math.min(s.hx,s.hy)-.5)/F));k("uFieldRadius",ln(Wt));let[co,fo,ho,mo]=s.corners?s.corners.map(w=>Math.max(0,Math.min(w,s.hx-.5,s.hy-.5)/F)):[Wt,Wt,Wt,Wt];k("uCorners",co,fo,ho,mo),k("uFieldCorners",ln(co),ln(fo),ln(ho),ln(mo)),k("uBodyX",s.bodyX/F),k("uDrop",(s.droplet?.x??0)/F,(s.droplet?.r??0)/F,(s.droplet?.k??0)/F);let Fn=s.droplets,po=Fn?Math.min(ko.length,Fn.length):0;k("uDropCount",po);for(let w=0;w<po;w++)k(ko[w],Fn[w].x/F,Fn[w].y/F,Fn[w].r/F,Fn[w].k/F);let Ke=s.blob;k("uBlob",(Ke?.x??0)/F,(Ke?.y??0)/F,(Ke?.hx??0)/F,(Ke?.hy??0)/F),k("uBlobShape",(Ke?.r??0)/F,(Ke?.k??0)/F),k("uBlobNeck",(Ke?.neck?.x??0)/F,(Ke?.neck?.w??0)/F),k("uBlobFade",Ke?.fade?.amount??0,Ke?.fade?.reach??.5);let Xt=Ke?.material;k("uBlobMat",z(Xt?.frost??0),Math.max(0,Xt?.blur??0)/F,Math.max(.05,Xt?.bendCurve??1.6),.35*Math.max(.05,Xt?.bendDepth??1)),k("uBlobLine",Math.max(0,Xt?.borderWidth??0)/F,z(Xt?.borderAlpha??0),Xt?1:0,z(Xt?.borderShade??1));let tr=Xt?.color??s.color;k("uBlobLook",tr[0],tr[1],tr[2],Math.max(0,Xt?.saturation??s.tune?.saturation??1)),k("uBevel",Math.max(s.bevel,2));let _t=s.tune??{};k("uRim",.55*s.strength*(_t.rim??1)),k("uCaustic",.08*s.strength*(_t.caustic??1)),k("uInner",.1*s.strength*(_t.inner??1)),k("uTopRefl",.3*s.strength*(_t.reflection??1)),k("uTopBase",.02*s.strength*(_t.reflection??1)),k("uRimWidth",Math.max(.05,_t.rimWidth??1)),k("uFresnel",.02*(_t.fresnel??1));let go=s.reflection?z(s.reflection.height*ve.reach,ve.reachMin,Math.max(ve.reachMin,ve.reachMax)):0,Ji=Math.max(.01,ve.depth)*Math.max(1,Math.min(s.hx,s.hy,go||1/0))/F;k("uMirror",z(ve.line)*ct,ve.band*ct,Ji,z(ve.dim)),k("uSoft",Math.max(0,ve.soft)*go/F);let nr=Math.max(ve.near+ve.mid+ve.far,.001);k("uSeen",ve.near/nr,ve.mid/nr,ve.far/nr,Math.max(0,ve.gain)),k("uBounce",Math.max(0,ve.bounce),z(ve.tint)*Ut),k("uFall",Math.max(.05,ve.fall)),k("uUnder",Math.max(0,ve.under),Math.max(ve.under+.001,ve.underFull)),k("uBendCurve",Math.max(.05,_t.bendCurve??1.6)),k("uEdgeBand",.35*Math.max(.05,_t.bendDepth??1)),k("uSaturation",Math.max(0,_t.saturation??1)),k("uFrostEdge",Math.max(.05,_t.frostEdge??1)),k("uShadow",s.shadow*s.strength),k("uShadowSoft",s.shadowSoftness),k("uShadowOffset",s.shadowOffset),k("uShadowFlush",s.shadowFlush?1:0),k("uSurface",...s.surface),k("uColor",...s.color),k("uEdgeClear",s.edgeClear),k("uBorder",...s.border??s.color);let ar=s.outline&&s.outline.alpha>0?Math.max(0,s.outline.width):0;k("uBorderWidth",s.border?(Math.max(0,s.borderWidth??1)+ar)/F:0),k("uOutline",...s.outline?.color??s.color,ar?z(s.outline.alpha):0),k("uOutlineWidth",ar/F),k("uBorderAlpha",z(s.borderAlpha??1));let{aim:bo,mix:Qi}=Ya(s);k("uLightDir",Math.cos(bo),Math.sin(bo)),k("uLightMix",Qi);let Zt=s.glow??_r(t);k("uGlow",(Zt?.x??0)/F,(Zt?.y??0)/F,(Zt?.r??0)/F,Math.max(0,Zt?.amount??0)),k("uGlowHalo",Zt?.halo?Zt.halo.around==="blob"&&Ke?2:1:0,z(Zt?.halo?.amount??0)),k("uGlowBlob",z(Zt?.blob??1));let Fe=kt.get(t),un=s.lightOf&&s.lightOf!==t?kt.get(s.lightOf):void 0;if(Fe&&(Fe.lent=!!un),un)Fe={...un,x:un.x+un.sx-un.bodyX-s.screenX,y:un.y+un.sy-s.screenY};else if(et.on&&s.pointerLight!==!1){if(!Fe){let Ne=Qe(t);Fe={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Ne&&getComputedStyle(Ne).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1,lent:!1},kt.set(t,Fe)}Fe.sx=s.screenX+s.bodyX,Fe.sy=s.screenY,Fe.hx=s.hx,Fe.hy=s.hy,Fe.bodyX=s.bodyX,Fe.blob=Ke?{x:Ke.x,y:Ke.y,hx:Ke.hx,hy:Ke.hy}:null;let w=Fe.press||Ue.id!==-1&&Ur(t,Fe)&&Pi(t);w!==Fe.press&&(Va=!0,w&&(Fe.x=Ue.x-s.screenX,Fe.y=Ue.y-s.screenY,Fe.onBlob=Dr(Fe)&&(Math.abs(Ue.x-Fe.sx)>Fe.hx||Math.abs(Ue.y-Fe.sy)>Fe.hy))),Fe.press=w}let jn=Fe?Ir(Fe,s):null;jn?k("uLight",jn[0]/F,jn[1]/F,jn[2]/F,jn[3]):k("uLight",0,0,1,0);let cn=t.button===!0&&Ht.on?Ct.get(t):void 0,vn=cn?Math.min(pa,cn.length/Cn):0;k("uNearCount",vn),vn&&k("uNearFade",Math.max(.01,Ht.lightFade));for(let w=0;w<vn;w++){let Ne=ga[w];for(let $e=0;$e<Ne.length;$e++){let gt=w*Cn+$e*4;k(Ne[$e],cn[gt],cn[gt+1],cn[gt+2],cn[gt+3])}k(_i[w],cn[w*Cn+Cn-2],cn[w*Cn+Cn-1])}for(let w of s.shows??[])k("uShows",w.x,w.y,w.w,w.h);if(A&&M.sent.length===mt.length&&mt.every((w,Ne)=>w===M.sent[Ne]))return;M.still=!ce&&s.face&&s.face.bezel>0&&(s.face.share??1)>=1&&!((G?.tab?.lift??0)>0)&&Yi(M.sent)?M.still+1:0,M.sent=mt.slice(),M.clear=!1;let wn=ki(O,$);e.activeTexture(e.TEXTURE0);let Ea=!!G&&!N(s,E,vn);I&&ce?I.held=g(I.back,ce.back.canvas,!0,Ge,Ea,s.face?f.face:f.clear):e.bindTexture(e.TEXTURE_2D,I?.back.tex??ae.back),I?.back.tex&&(Ea&&!ce&&!I.levels&&(e.generateMipmap(e.TEXTURE_2D),M.still=0),(Ea||ce)&&(I.levels=Ea)),e.activeTexture(e.TEXTURE1),I&&ce?.front&&re?g(I.front,ce.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,Oe&&I?.front.tex||ae.front),Xe&&Gt?([Xe.pic,Xe.was]=[Xe.was,Xe.pic],e.activeTexture(e.TEXTURE5),g(Xe.next,B.canvas,!0)):Xe&&(e.activeTexture(Xe.since?e.TEXTURE5:e.TEXTURE2),g(Xe.since?Xe.next:Xe.pic,B.canvas,!0)),Rt?.since&&(jt>=1?de(Rt):Y(Rt,jt)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,Rt?.pic.tex||ae.back);let Jt=wt(s,E),xo=Jt?Math.ceil(O/Jt)+1:0,vo=Jt?Math.ceil($/Jt)+1:0,wo=Jt>0&&K(xo,vo),ze=st(yt(s,vn>0,wo));if(!ze)return uo(e.isContextLost()?void 0:null);vt(ze),Ri(ze);let yo=bn.get(t);yo&&!M.still&&(yo.colours=0);let pt=M.still>=$r.after&&ze.keptAt?Ki(t,s,E,O,$,vn):void 0,yn=pt?.colours===3;if(ze.reads&&!yn&&(e.uniform3f(ze.keptAt,0,0,0),ze.reads=!1),wo&&!yn){let w=1/(Jt*le.w),Ne=1/(Jt*le.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,ae.front),e.bindFramebuffer(e.FRAMEBUFFER,le.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,xo,vo),e.uniform4f(ze.frostPassAt,1,Jt,w,Ne),e.uniform2f(ze.origin,0,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,le.tex),e.uniform4f(ze.frostPassAt,2,Jt,w,Ne),ze.frostPassHeld=2}else ze.frostPassHeld&&(e.uniform4f(ze.frostPassAt,0,1,0,0),ze.frostPassHeld=0);pt&&!yn&&(e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,Le),e.bindFramebuffer(e.FRAMEBUFFER,Vr),e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,pt.tex,0,pt.colours++),e.viewport(-pt.x,-pt.y,O,$),e.uniform3f(ze.keptAt,pt.colours,pt.x,pt.y),e.uniform2f(ze.origin,-pt.x,-pt.y),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),ze.reads=!0),(yn||ze.reads)&&(yn&&(e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,pt.tex)),e.uniform3f(ze.keptAt,yn?4:0,pt?.x??0,pt?.y??0),ze.reads=yn);let Eo=Hi(s,E,O,$,vn,!!Zt?.halo)??{x:0,y:0,w:O,h:$},Mo=s.shows?qi(s.shows,Eo,E):[Eo];e.uniform2f(ze.origin,wn.x,wn.y),e.viewport(wn.x,wn.y,O,$),e.enable(e.SCISSOR_TEST);for(let w of Mo)e.scissor(wn.x+w.x,wn.y+$-w.y-w.h,w.w,w.h),e.drawArrays(e.TRIANGLES,0,3);e.disable(e.SCISSOR_TEST),ze.warm=!0,gn.push({v:t,...wn,w:O,h:$,only:Mo}),t.canvas.settle=qn,t.drawn?.()},Yr=new WeakSet,Qa=(...t)=>{try{ji(...t)}catch(a){Yr.has(t[0])||console.error("[liquid-glass] a glass could not be drawn",a),Yr.add(t[0]);let u=[f.clear.canvas,f.face.canvas,B.canvas,ee];for(let d of U.values())for(let m of[d.back,d.front])m&&u.push(m.canvas);for(let d of u)d.width=d.height=0;f.clear=h(),f.face=h(),B=h(),ee=document.createElement("canvas"),J=ee.getContext("2d",{willReadFrequently:!0}),U.clear()}},Kn=new Set,Kr=t=>{let a=!1;for(let u of[...Kn])u(t)?a=!0:Kn.delete(u);return a},xa=!1,va=0,jr=t=>{let a=va?Math.min((t-va)/1e3,.03333333333333333):.016666666666666666;va=t,xa=Kr(a),xa?requestAnimationFrame(jr):va=0},Zr=()=>{xa||!Kn.size||(xa=!0,requestAnimationFrame(jr))},sn=0,wa=0,Zi=t=>{if(sn=0,Dt)return;for(let A of Je.keys()){let I=A.visible?sa(za(A)):void 0;I?.ready===void 0&&I&&ot(I)&&se(I)}Wn.clear();let a=wa?Math.min((t-wa)/1e3,1/30):1/60;wa=t;let u=Br.matches,d=Ce.active&&!u?1:0,m=Ce.mix;Ce.mix+=(d-Ce.mix)*Math.min(1,a*6),Math.abs(Ce.mix-d)<.002&&(Ce.mix=d);let p=Ce.moved||Ce.mix!==m,s=Ce.slid;Ce.moved=Ce.slid=!1;let M=Ce.mix!==d;pe=xe||M,Kr(a)&&(M=pe=!0);let E=Ht.on;if(!E&&Ct.size){for(let A of Ct.keys())A.near=void 0,A.dirty=!0;Ct.clear()}let D=[],O=!1,$=!1,F=ba;ba=!1;for(let A of ut){if(Je.size&&Ei(A,t)){A.visible&&($=!0);continue}let I=A.step(a,u),ce=Gi(A,a,u),re=I||ce,Oe=Di(A,a,u),Se=Ui(A,a,u),Ge=Oe||Se;(re||Ge)&&(M=pe=!0);let Ut=E&&A.button===!0;Ut&&A.visible!==ja.has(A)&&(F=!0);let ct=Ee.delete(A);if(!A.visible)continue;let Te=A.repaint===!0;if(A.around==="changed"){let Gt=W.get(A);Gt&&O?$=!0:(A.around=void 0,Gt&&(O=ct=Gt.due=!0))}let Ye=s&&!p&&Bi(A),Xe=p||s&&!Ye;if(Ye&&Ut&&(F=!0),re||Ge||A.dirty||Te||Xe||ct){let Gt=!(re||Ge||A.dirty||Te||Xe),Rt=A.dirty;A.dirty=!1,A.repaint=!1;let jt=!(re||Ge||Rt||Te);if(Ut?D.push({v:A,refresh:Rt,repaint:re||Rt||Te,kept:Gt,lightOnly:jt}):Qa(A,Rt,re||Rt||Te,void 0,Gt,jt),Dt)return}}if(E&&(D.length||F)){let A=new Map;for(let re of D)A.set(re.v,re.v.lens(re.refresh));let{changed:I,regrouped:ce}=Ii(A);for(let re of D)Qa(re.v,re.refresh,re.repaint||ce.has(re.v),A.get(re.v),re.kept,re.lightOnly&&!I.has(re.v)&&!ce.has(re.v));for(let re of I)re.visible&&!Je.has(re)&&!D.some(Oe=>Oe.v===re)&&Qa(re,!1,ce.has(re),A.get(re))}if(Ci(M),Va&&(M=!0),Va=!1,M)for(let A of S)A.busy=!0;if(S.length=0,xe=M,M)Ae();else{sn||(wa=0);let A=!1;for(let[I,ce]of W)ce.busy&&(ce.busy=!1,ce.due=!0,ce.at=0,I.repaint=!0,A=!0);A&&Ae()}(Ee.size||$)&&Ae(),sn||Pr();let G=Je.size>0&&Bt();rn&&!G&&pn(),rn=G},Ae=()=>{!sn&&!Dt&&(sn=requestAnimationFrame(Zi))},ya=()=>{for(let t of ut)t.dirty=!0;Ae()},Jr=120,Tt={at:0,timer:0,boxes:new Set,beside:new Set},Qr=()=>{let t=Jr-(performance.now()-Tt.at);if(t>1){Tt.timer=window.setTimeout(Qr,t);return}Tt.timer=0,Tt.boxes.clear();let a=!1;for(let u of Tt.beside)ut.has(u)&&(u.around="changed",a=!0);Tt.beside.clear(),a&&Ae()};window.addEventListener("scroll",t=>{let a=t.target instanceof Element?t.target:null;if(!(!a||!W.size)){if(!Tt.boxes.has(a)){Tt.boxes.add(a);let u;for(let[d,m]of W){if(!d.visible||!m.w||Tt.beside.has(d)||a.contains(d.canvas))continue;u??=a.getBoundingClientRect();let p=d.canvas.getBoundingClientRect();u.right>p.left-m.reach&&u.left<p.right+m.reach&&u.bottom>p.top-m.reach&&u.top<p.bottom+m.reach&&(Tt.beside.add(d),d.around="moving")}}Tt.at=t.timeStamp,Tt.timer||(Tt.timer=window.setTimeout(Qr,Jr))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",t=>{t.pointerType==="mouse"&&(Ce.x=t.clientX,Ce.y=t.clientY,Ce.active=!0,Ce.moved=!0,Ae())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Ce.active=!1,Ce.moved=!0,Ae()}),window.addEventListener("pointerdown",t=>{if(!_e.on||t.button!==0||Br.matches||!(t.target instanceof Node)||or.has(t))return;let a=null,u=null;for(let p of ut){let s=Qe(p);if(!(p.pull!==!0||!s||!s.contains(t.target)||s.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(It.get(p)?.by)return;(!u||u.contains(s))&&(a=p,u=s)}}if(!a||!u)return;let d=zr(a);if(!d.moved){let p=getComputedStyle(u).translate;d.own=!p||p==="none"?null:p.split(" ")}let m=Nr(u,d);d.by={id:t.pointerId,x:t.clientX,y:t.clientY,nowX:t.clientX,nowY:t.clientY,cx:m.x,cy:m.y,lastX:m.x,lastY:m.y,size:Math.max(u.offsetWidth,u.offsetHeight)},d.driftX=d.driftY=0,a.held=!0,Ae()},{passive:!0,capture:!0}),window.addEventListener("pointermove",t=>{for(let a of It.values())a.by?.id===t.pointerId&&(a.by.nowX=t.clientX,a.by.nowY=t.clientY,Ae())},{passive:!0,capture:!0});let eo=t=>{for(let[a,u]of It)u.by?.id===t.pointerId&&(Or(a,u),Ae())};window.addEventListener("pointerup",eo,{passive:!0,capture:!0}),window.addEventListener("pointercancel",eo,{passive:!0,capture:!0});let to=()=>{Ce.moved=!0,Ae()};window.addEventListener("pointermove",t=>{!et.on||t.pointerId!==Ue.id||(Ue.x=t.clientX,Ue.y=t.clientY,Ue.over=t.target,Ce.slid=!0,Ae())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",t=>{!et.on||t.button!==0||or.has(t)||(Ue.x=t.clientX,Ue.y=t.clientY,Ue.over=t.target,Ue.id=t.pointerId,to())},{passive:!0,capture:!0});let no=t=>{if(t.pointerId===Ue.id){Ue.id=-1,Ue.over=null;for(let a of kt.values())a.press=!1;to()}};window.addEventListener("pointerup",no,{passive:!0,capture:!0}),window.addEventListener("pointercancel",no,{passive:!0,capture:!0}),window.addEventListener("pointerdown",t=>{if(t.button!==0||or.has(t)||!(t.target instanceof Node))return;let a=t.target instanceof Element?t.target.closest(Gr):null,u=a&&!a.matches('[data-disabled], [aria-disabled="true"]')?a:null,d=null,m=null;for(let s of ut){let M=Qe(s);!M||M.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(s.button===!0||!!s.flash?!(s.pressArea??M).contains(t.target):!u||s.choices===!1||!s.visible||!M.contains(u))||(!m||m.contains(M))&&(d=s,m=M)}let p=d&&Vn(d,t.clientX,t.clientY,d.button===!0||d.flash?void 0:u??void 0);p&&(p.by=t.pointerId)},{passive:!0,capture:!0});let ao=t=>{for(let a of Kt.values())a.by===t.pointerId&&(a.by=-1,Ae())};window.addEventListener("pointerup",ao,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ao,{passive:!0,capture:!0});let ro=t=>{if(t.key!==" "&&t.key!=="Enter")return;let a=t.type==="keydown";if(a&&t.repeat)return;if(!a){for(let M of Kt.values())M.key=!1;return Ae()}let u=document.activeElement;if(!u)return;let d=u.closest(Gr),m=d&&!d.matches('[data-disabled], [aria-disabled="true"]')?d:null,p=null,s=null;for(let M of ut){let E=Qe(M);if(!(!E||E.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(M.button===!0){if(!u.contains(M.canvas))continue;let D=Vn(M);D&&(D.key=!0)}else m&&M.choices!==!1&&M.visible&&E.contains(m)&&(!s||s.contains(E))&&(p=M,s=E)}if(p&&m){let M=m.getBoundingClientRect(),E=Vn(p,M.left+M.width/2,M.top+M.height/2,m);E&&(E.key=!0)}Ae()};window.addEventListener("keydown",ro,!0),window.addEventListener("keyup",ro,!0),window.addEventListener("focusout",()=>{for(let t of Kt.values())t.key=!1;Ae()},!0);let oo=t=>{if(t.key!==" "&&t.key!=="Enter")return;let a=t.type==="keydown";if(a&&(!et.on||t.repeat))return;let u=document.activeElement;for(let[d,m]of kt){let p=a&&!m.free&&!!u&&u.contains(d.canvas);p&&!m.key&&!m.press&&(m.x=m.bodyX,m.y=0),m.key=p}Ae()};window.addEventListener("keydown",oo,!0),window.addEventListener("keyup",oo,!0),window.addEventListener("focusout",()=>{for(let t of kt.values())t.key=!1;Ae()},!0),new MutationObserver(ya).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(ya).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ya),window.addEventListener("resize",ya,{passive:!0});let io=new WeakSet,so=()=>{let t=h();return t.canvas.width=t.canvas.height=1,t},er=so(),lo=null;ea=t=>{if(io.has(t))return!0;let a=e.getParameter(e.ACTIVE_TEXTURE);e.activeTexture(e.TEXTURE7),lo||e.bindTexture(e.TEXTURE_2D,lo=e.createTexture());try{return er.ctx.drawImage(t,0,0,1,1,0,0,1,1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,er.canvas),!e.isContextLost()}catch{return er=so(),!1}finally{e.activeTexture(a)}};let uo=t=>{if(!Dt){Dt=!0,ea=null;for(let{v:a}of gn)delete a.canvas.settle;gn.length=0;for(let a of ut)a.lost(),a.ctx.clearRect(0,0,a.canvas.width,a.canvas.height);for(let[a,u]of It){let d=Qe(a);a.held=!1,d&&u.moved&&(d.style.translate=""),d&&u.scaled&&(d.style.scale="")}It.clear(),Zr(),Ta=t}};n.addEventListener("webglcontextlost",()=>uo(void 0));for(let t of ls.splice(0))ia(t,!0);return l||ia([]),{prepare:ia,add:t=>{ut.add(t),io.add(t.canvas),ba=!0,t.parts&&(ia(t.parts),yi(t)&&Je.set(t,{since:0})),Ae()},remove:t=>{t.canvas.settle&&qn(),delete t.canvas.shows,ut.delete(t),Pr(),Je.delete(t)&&pn(),kt.delete(t),Kt.delete(t),t.button===!0&&(ba=!0,Ae()),Ct.delete(t),ja.delete(t),t.near=void 0;let a=It.get(t);if(a){It.delete(t),t.held=!1;let m=Qe(t);m&&a.moved&&(m.style.translate=""),m&&a.scaled&&(m.style.scale="")}let u=W.get(t);u&&(W.delete(t),Ee.delete(t),clearTimeout(u.timer),e.deleteTexture(u.pic.tex),e.deleteTexture(u.was.tex),e.deleteTexture(u.next.tex)),Ja(t);let d=v.get(t);d&&(v.delete(t),e.deleteTexture(d.back.tex),e.deleteTexture(d.front.tex))},wake:Ae,light:(t,a)=>{t.button===!0||a?.press?Vn(t,void 0,void 0,void 0,a?.on,a?.press===!0&&t.button!==!0,a?.brief):Vn(t,void 0,void 0,a?.on??Qe(t)??void 0,void 0,!1,a?.brief)},lit:t=>(Kt.get(t)?.glow.x??0)>.004||(kt.get(t)?.glow.x??0)>.004,drive:t=>(Kn.add(t),Dt?Zr():Ae(),()=>{Kn.delete(t)}),awaits:t=>[...Je.keys()].some(a=>a.visible&&Qe(a)===t),resolveColor:Li}}var Ta,ea=null,ls=[];function ta(){return typeof window>"u"?null:(Ta===void 0&&(Ta=ss()),Ta)}var us=["TopLeft","TopRight","BottomRight","BottomLeft"];function Co(n,e,r){let l=n.borderRadius;if(l&&!l.includes("%")&&!l.includes(" ")&&!l.includes("/"))return Math.min(parseFloat(l)||0,e/2,r/2);let o=n.borderTopLeftRadius;return!o.includes("%")&&!o.includes(" ")&&o===n.borderTopRightRadius&&o===n.borderBottomRightRadius&&o===n.borderBottomLeftRadius?Math.min(parseFloat(o)||0,e/2,r/2):us.map(c=>{let[h="0",b=h]=n[`border${c}Radius`].split(" ");return{x:Math.max(0,Mn(h,e)),y:Math.max(0,Mn(b,r))}})}var Oo=n=>typeof n=="number"?n>0:n.some(e=>e.x>0&&e.y>0),cs=(n,e)=>typeof n=="number"?Math.max(0,n-e):n.map(r=>({x:Math.max(0,r.x-e),y:Math.max(0,r.y-e)})),Gn=n=>!!n&&n!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(n)&&!/\/\s*0\)$/.test(n);function en(n,e){let r=[],l=0,o=0;for(let c=0;c<n.length;c++){let h=n[c];h==="("?l++:h===")"?l--:h===e&&l===0&&(r.push(n.slice(o,c)),o=c+1)}return r.push(n.slice(o)),r.map(c=>c.trim()).filter(Boolean)}var Mn=(n,e)=>n.endsWith("%")?e*parseFloat(n)/100:parseFloat(n)||0;function Pn(n,e){if(!n)return e/2;let r=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(n);return r?e*Number(r[1])/100+(r[2]==="-"?-1:1)*Number(r[3]):/^-?[\d.]/.test(n)?Mn(n,e):n==="left"||n==="top"?0:n==="right"||n==="bottom"?e:e/2}function hr(n,e,r){let[l,o,c,h]=en(n," ");return h?[l==="right"?e-Pn(o,e):Pn(o,e),c==="bottom"?r-Pn(h,r):Pn(h,r)]:((l==="top"||l==="bottom"||o==="left"||o==="right")&&([l,o]=[o,l]),[Pn(l,e),Pn(o,r)])}var Ao=new WeakMap,na=null;function Dn(n,e=""){let r=n instanceof HTMLCanvasElement;if(r&&ea)return ea(n);let l=r?void 0:Ao.get(n);if(l&&l.key===e)return l.ok;let o=!1;try{na??=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d",{willReadFrequently:!0}),na&&(na.drawImage(n,0,0,1,1),na.getImageData(0,0,1,1),o=!0)}catch{na=null}return r||Ao.set(n,{key:e,ok:o}),o}var sr=new WeakMap;function mr(n,e){if(n.complete)return n.naturalWidth>0;if(!e)return!1;let r=sr.get(n);if(!r){let l=r=new Set;sr.set(n,l),n.addEventListener("load",()=>{sr.delete(n),l.forEach(o=>o())},{once:!0})}return r.add(e),!1}var fs=n=>{try{let e=new URL(n,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},Ra=new Map;function Io(n){let e=Ra.get(n);return e||(Ra.size>200&&Ra.clear(),e=new Image,fs(n)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=n,Ra.set(n,e)),e}function Fo(n,e,r,l,o,c,h){let b=h.objectFit,i=o.w,f=o.h;if(b!=="fill"){let R=Math.min(o.w/r,o.h/l),P=b==="cover"?Math.max(o.w/r,o.h/l):b==="none"?1:b==="scale-down"?Math.min(1,R):R;i=r*P,f=l*P}let[x,g]=hr(h.objectPosition,o.w-i,o.h-f),y=Oo(c)||i>o.w+.5||f>o.h+.5;y&&(n.save(),n.beginPath(),n.roundRect(o.x,o.y,o.w,o.h,c),n.clip()),n.drawImage(e,o.x+x,o.y+g,i,f),y&&n.restore()}var Lo=new WeakMap,Po=!1;function ds(n,e,r,l,o,c){if(Po)return;let h=`${r}|${c}|${Math.round(l.w)}x${Math.round(l.h)}`,b=Lo.get(e);if(!b||b.key!==h){let i=e.cloneNode(!0),f=[e,...e.querySelectorAll("*")],x=[i,...i.querySelectorAll("*")];f.forEach((y,R)=>{let P=getComputedStyle(y),U=x[R];U.removeAttribute("class"),U.style.fill=P.fill,U.style.stroke=P.stroke,U.style.animation="none"}),i.setAttribute("xmlns","http://www.w3.org/2000/svg"),i.setAttribute("width",String(l.w)),i.setAttribute("height",String(l.h)),i.style.color=r;let g=new Image;g.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(i))}`,b={key:h,image:g},Lo.set(e,b),e.querySelector(":not(g, path, circle, ellipse, rect, line, polyline, polygon, title)")||ys.add(g)}mr(b.image,o)&&(Dn(b.image)?n.drawImage(b.image,l.x,l.y,l.w,l.h):Po=!0)}function Bo(n,e){let r=[];for(let l of n){let o=en(l," "),c=[];for(;o.length&&/^-?[\d.]+(%|px)$/.test(o[o.length-1]);)c.unshift(o.pop());if(!o.length)continue;let h=o.join(" ").replace(/currentcolor/gi,e);c.length||r.push({color:h,at:null,px:!1});for(let b of c)r.push({color:h,at:parseFloat(b),px:b.endsWith("px")})}return r.length>1?r:null}function Wo(n,e){let r=/^url\((['"]?)(.*)\1\)$/.exec(n);if(r)return{kind:"url",src:r[2]};let l=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(n);if(!l)return null;let o=!!l[1],c=en(l[3],","),h=c[0]??"",b=h.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),i=b===""&&h!=="";if(l[2]==="linear"){let P=Math.PI,U="",V=i;if(/^to\s/.test(b)){let X=/top/.test(b)?"t":/bottom/.test(b)?"b":"",C=/left/.test(b)?"l":/right/.test(b)?"r":"";X&&C?U=X+C:P={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[X||C]??Math.PI,V=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(b)){let X=parseFloat(b);P=b.endsWith("turn")?X*Math.PI*2:b.endsWith("grad")?X*Math.PI/200:b.endsWith("rad")?X:X*Math.PI/180,V=!0}let _=Bo(V?c.slice(1):c,e);return _&&{kind:"linear",repeating:o,stops:_,angle:P,corner:U}}let f=i||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(b),[x="",g="center"]=f?b.split(/\s*\bat\s+/):[],y=x.match(/-?[\d.]+(px|%)/g)??[],R=Bo(f?c.slice(1):c,e);return R&&{kind:"radial",repeating:o,stops:R,circle:/circle/.test(x)||y.length===1,extent:/(closest|farthest)-(side|corner)/.exec(x)?.[0]??"farthest-corner",size:y,at:g}}var Sa=new Map;function hs(n){let e=n.backgroundImage,r=/currentcolor/i.test(e)?`${e}|${n.color}`:e,l=Sa.get(r);return l||(Sa.size>300&&Sa.clear(),l=en(e,",").map(o=>Wo(o,n.color)),Sa.set(r,l)),l}function Do(n){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(n);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let r=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(n);return r?`${r[1]} / 0)`:n}function Uo(n,e,r,l=1){let o=n.map(x=>x.at===null?null:x.px?x.at/Math.max(e,1e-6):x.at/100);o[0]===null&&(o[0]=0),o[o.length-1]===null&&(o[o.length-1]=1);for(let x=1;x<o.length;x++){if(o[x]===null){let g=x;for(;o[g]===null;)g++;let y=o[x-1],R=Math.max(o[g],y);for(let P=x;P<g;P++)o[P]=y+(R-y)*(P-x+1)/(g-x+1)}o[x]=Math.max(o[x],o[x-1])}let c=[];n.forEach((x,g)=>{let y=o[g],R=n[g-1],P=n[g+1],U=!Gn(x.color),V=U&&!!R&&Gn(R.color),_=U&&!!P&&Gn(P.color);V&&c.push([y,Do(R.color)]),_&&c.push([y,Do(P.color)]),!V&&!_&&c.push([y,x.color])});let h=c[0][0],b=c[c.length-1][0],i=b-h;if(r&&i>1e-4){let x=Math.floor(-h/i),g=Math.ceil((l-h)/i)-x;if(g>200)return null;let y=c;c=[];for(let R=x;R<x+g;R++)for(let[P,U]of y)c.push([P+R*i,U]);h+=x*i,b=h+g*i}let f=Math.max(b-h,.02/Math.max(e,1e-6));return{from:h,to:h+f,stops:c.map(([x,g])=>[Math.min(1,Math.max(0,(x-h)/f)),g])}}var Go=(n,e)=>{for(let[r,l]of e)_o(r),_o(l),n.addColorStop(r,l)};function Xo(n,e,r,l){if(e.kind==="linear"){let P=e.angle;if(e.corner){let v=Math.atan2(l,r);P={tr:v,br:Math.PI-v,bl:Math.PI+v,tl:-v}[e.corner]??v}let U=Math.sin(P),V=Math.cos(P),_=Math.abs(r*U)+Math.abs(l*V),X=Uo(e.stops,_,e.repeating);if(!X)return;let C=v=>r/2+U*_*(v-.5),T=v=>l/2-V*_*(v-.5),N=n.createLinearGradient(C(X.from),T(X.from),C(X.to),T(X.to));Go(N,X.stops),n.fillStyle=N,n.fillRect(0,0,r,l);return}let[o,c]=hr(e.at,r,l),h=[Math.abs(o),Math.abs(r-o)],b=[Math.abs(c),Math.abs(l-c)],i=e.extent.startsWith("closest")?Math.min:Math.max,f=i(...h),x=i(...b);if(e.size.length?(f=Mn(e.size[0],r),x=e.size[1]?Mn(e.size[1],l):f):e.circle?f=x=e.extent.endsWith("corner")?Math.hypot(f,x):i(f,x):e.extent.endsWith("corner")&&(f*=Math.SQRT2,x*=Math.SQRT2),f<.01||x<.01)return;let g=Uo(e.stops,f,e.repeating,Math.hypot(Math.max(...h)/f,Math.max(...b)/x));if(!g)return;let y=Math.max(0,f*g.from),R=n.createRadialGradient(0,0,y,0,0,Math.max(f*g.to,y+.001));Go(R,g.stops),n.save(),n.translate(o,c),n.scale(1,x/f),n.fillStyle=R,n.fillRect(-o,-c*f/x,r,l*f/x),n.restore()}function ms(n,e,r,l,o){let c=hs(e),h=en(e.backgroundSize,","),b=en(e.backgroundPosition,","),i=en(e.backgroundRepeat,",");for(let f=c.length-1;f>=0;f--){let x=c[f];if(!x)continue;let g=null,y=r.w,R=r.h;if(x.kind==="url"){if(g=Io(x.src),!mr(g,o)||!Dn(g))continue;y=g.naturalWidth,R=g.naturalHeight}let P=h[f%h.length]??"auto";if(P==="cover"||P==="contain"){let ue=(P==="cover"?Math.max:Math.min)(r.w/y,r.h/R);y*=ue,R*=ue}else{let[ue="auto",me="auto"]=en(P," "),ee=y/R;ue!=="auto"&&(y=Mn(ue,r.w)),me!=="auto"&&(R=Mn(me,r.h)),g&&ue!=="auto"&&me==="auto"&&(R=y/ee),g&&ue==="auto"&&me!=="auto"&&(y=R*ee)}if(!(y>=.5&&R>=.5))continue;let[U,V]=hr(b[f%b.length]??"0% 0%",r.w-y,r.h-R),_=i[f%i.length]??"repeat",[X,C=X]=_.split(" "),T=_!=="repeat-y"&&X!=="no-repeat",N=_!=="repeat-x"&&C!=="no-repeat",v=r.x+U,B=r.y+V,S=T?Math.floor((l.x-v)/y):0,W=T?Math.floor((l.x+l.w-v-.01)/y):0,q=N?Math.floor((l.y-B)/R):0,Ee=N?Math.floor((l.y+l.h-B-.01)/R):0;if(!((W-S+1)*(Ee-q+1)>400))try{for(let ue=q;ue<=Ee;ue++)for(let me=S;me<=W;me++)n.save(),n.translate(v+me*y,B+ue*R),g?n.drawImage(g,0,0,y,R):Xo(n,x,y,R),n.restore()}catch{n.restore()}}}var Un,dr=n=>{n.restore(),Un=void 0};function ps(n,e,r,l,o,c,h,b){let i=e.textContent??"",f=i.replace(/\s+/g," ").trim();if(!f)return;b.selectNodeContents(e);let x=[...b.getClientRects()].filter(T=>T.width>.5);if(!x.some(h))return;let g=r.textTransform;g==="uppercase"?f=f.toLocaleUpperCase(c):g==="lowercase"?f=f.toLocaleLowerCase(c):g==="capitalize"&&(f=f.replace(/(^|\s)(\S)/g,(T,N,v)=>N+v.toUpperCase()));let y=r.direction==="rtl";n.direction=y?"rtl":"ltr",n.textAlign="left",n.fillStyle=r.color,n.textBaseline="alphabetic";let R=`${r.fontStyle} ${r.fontWeight} ${r.fontSize} ${r.fontFamily}`,P=r.letterSpacing;if(Un?.font!==R||Un.spacing!==P){n.font=R,"letterSpacing"in n&&(n.letterSpacing=P==="normal"?"0px":P);let T=n.measureText("Hg\u0130\u015F");Un={font:R,spacing:P,ascent:T.fontBoundingBoxAscent,descent:T.fontBoundingBoxDescent,space:n.measureText(" ").width}}let{ascent:U,descent:V,space:_}=Un,X=f.split(" "),C=0;return x.forEach((T,N)=>{let v="";if(N===x.length-1)v=X.slice(C).join(" ");else for(;C<X.length;){let W=v?`${v} ${X[C]}`:X[C];if(v&&n.measureText(W).width>T.width+1)break;v=W,C++}if(!v||!h(T))return;let B=N===0&&!y&&/^\s/.test(i)&&T.width-n.measureText(v).width>_*.5?_:0,S=T.top-o+(T.height-(U+V))/2+U;n.fillText(v,T.left-l+B,S)}),x}var Qt;function gs(n,e,r,l){let o=n.getTransform(),c=o.a,h=o.d,b=Math.max(0,Math.floor(e.x*c+o.e)),i=Math.max(0,Math.floor(e.y*h+o.f)),f=Math.min(n.canvas.width,Math.ceil((e.x+e.w)*c+o.e))-b,x=Math.min(n.canvas.height,Math.ceil((e.y+e.h)*h+o.f))-i;if(f<1||x<1)return;let g=Math.ceil(l*c*3);Qt??=document.createElement("canvas"),Qt.width=f+2*g,Qt.height=x+2*g;let y=Qt.getContext("2d");y&&(y.imageSmoothingEnabled=!1,y.drawImage(n.canvas,b,i,f,x,g,g,f,x),y.drawImage(Qt,g,g,1,x,0,g,g,x),y.drawImage(Qt,g+f-1,g,1,x,g+f,g,g,x),y.drawImage(Qt,0,g,f+2*g,1,0,0,f+2*g,g),y.drawImage(Qt,0,g+x-1,f+2*g,1,0,g+x,f+2*g,g),n.save(),n.beginPath(),n.roundRect(e.x,e.y,e.w,e.h,r),n.clip(),n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.clearRect(b,i,f,x),n.filter=`blur(${l*c}px)`,n.drawImage(Qt,b-g,i-g),n.restore())}function bs(n,e){let r=n.maskImage||n.webkitMaskImage;if(!r||r==="none"||!r.includes("gradient(")||en(r,",").length!==1)return null;let l=n.maskSize||"auto",o=n.maskPosition||"0% 0%";if(l!=="auto"&&l!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(o))return null;let h=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(r)?e.w:e.h,b=r.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(f,x,g,y)=>`${h*Number(x)/100+(g==="-"?-1:1)*Number(y)}px`);if(b.includes("calc("))return null;let i=Wo(b,n.color);return i&&i.kind!=="url"?i:null}var xs=[],lr=0;function vs(n,e,r,l){let o=n.getTransform(),c=Math.max(0,Math.floor(e.x*o.a+o.e)),h=Math.max(0,Math.floor(e.y*o.d+o.f)),b=Math.min(n.canvas.width,Math.ceil((e.x+e.w)*o.a+o.e))-c,i=Math.min(n.canvas.height,Math.ceil((e.y+e.h)*o.d+o.f))-h;if(b<1||i<1)return;let f=xs[lr]??=[document.createElement("canvas"),document.createElement("canvas")],x=f.map(R=>(R.width=b,R.height=i,R.getContext("2d"))),[g,y]=x;if(!g||!y)return void l();g.drawImage(n.canvas,c,h,b,i,0,0,b,i),n.save(),n.beginPath(),n.rect(e.x,e.y,e.w,e.h),n.clip(),lr++;try{l()}finally{lr--,dr(n)}y.drawImage(n.canvas,c,h,b,i,0,0,b,i);try{for(let[R,P]of[[g,"destination-out"],[y,"destination-in"]])R.globalCompositeOperation=P,R.setTransform(o.a,0,0,o.d,o.e-c+e.x*o.a,o.f-h+e.y*o.d),Xo(R,r,e.w,e.h),R.setTransform(1,0,0,1,0,0),R.globalCompositeOperation="source-over"}catch{return}n.save(),n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.filter="none",n.clearRect(c,h,b,i),n.drawImage(f[0],c,h),n.globalCompositeOperation="lighter",n.drawImage(f[1],c,h),n.restore()}var ur,cr=0,ws=!1,_o=n=>{ur&&(ur[cr]!==n&&(ur[cr]=n,ws=!1),cr++)},ys=new WeakSet;function Es(n,e,r){let l=e!=="static",o=(l||r)&&n.zIndex!=="auto"&&parseInt(n.zIndex,10)||0;return o?[o<0?0:3,o]:[l||n.opacity!=="1"||n.transform!=="none"||n.filter!=="none"||n.isolation==="isolate"||(n.backdropFilter||"none")!=="none"?2:1,0]}function Ms(n,e){if(!n||n==="none")return null;let r=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(n);if(r){let U=new Path2D;return U.addPath(new Path2D(r[1]),new DOMMatrix().translate(e.x,e.y)),U}let l=/^inset\((.*)\)$/s.exec(n);if(!l)return null;let[o,c=""]=l[1].split(/\s+round\s+/),h=(U,V)=>U.endsWith("%")?parseFloat(U)/100*V:parseFloat(U)||0,b=o.trim().split(/\s+/),i=h(b[0],e.h),f=h(b[1]??b[0],e.w),x=h(b[2]??b[0],e.h),g=h(b[3]??b[1]??b[0],e.w),y=Math.max(0,e.w-g-f),R=Math.max(0,e.h-i-x),P=new Path2D;return P.roundRect(e.x+g,e.y+i,y,R,Math.min(c?h(c.trim().split(/\s+/)[0],Math.min(y,R)):0,y/2,R/2)),P}var Ts=["Top","Right","Bottom","Left"],Bn=(n,e)=>[2*n[0]-e[0],2*n[1]-e[1]],zo=n=>n.width<=0||n.height<=0||n.width<=1&&n.height<=1,fr;function Rs(n){if(fr?.of===n)return fr.is;let e;try{e=Intl.getCanonicalLocales(n)[0]}catch{}return fr={of:n,is:e},e}var No=4;function ka(n,e,r){let{origin:l,region:o,pinnedIn:c,skip:h,onStale:b,cacheKey:i=document.documentElement.className,found:f,seen:x}=r,g=l.left,y=l.top,R=[],P=v=>!o||v.right>o.left&&v.left<o.right&&v.bottom>o.top&&v.top<o.bottom,U=Rs(document.documentElement.lang),V=document.createRange();Un=void 0;let _=v=>{let B=x?.get(v);if(B)return B.rect;let S=v.getBoundingClientRect();return x?.set(v,{rect:S}),S},X=v=>{let B=x?.get(v);return B?B.style??=getComputedStyle(v):getComputedStyle(v)},C=(v,B,S=!1,W=X(v),q="",Ee)=>{if(h?.(v))return;let ue=W.display;if(ue==="none"||W.visibility==="hidden")return;let me=B*Number(W.opacity);if(me<.01)return;if(q==="fixed"||q==="sticky"){R.push({element:v,opacity:B}),f?.pinned.push(v);return}let ee=()=>{let ne=[];if(W.contentVisibility==="hidden")return;let ge=v instanceof HTMLDetailsElement&&!v.open?v.querySelector(":scope > summary"):void 0;for(let de of v.childNodes){if(ge!==void 0&&de!==ge)continue;if(!(de instanceof Element)){de.nodeType===Node.TEXT_NODE&&/\S/.test(de.nodeValue??"")&&ne.push({node:de,childStyle:null,position:"",layer:1,z:0});continue}let Y=_(de),L=zo(Y)||!P(Y),be=Y.width>0||Y.height>0;if(L&&be&&!f)continue;let pe=X(de),xe=pe.position;L&&xe!=="fixed"&&xe!=="sticky"&&(be||pe.display!=="contents")||ne.push({node:de,childStyle:pe,position:xe,rect:Y,layer:1,z:0})}if(ne.length>1){let de=/flex|grid/.test(ue);for(let Y of ne)Y.childStyle&&([Y.layer,Y.z]=Es(Y.childStyle,Y.position,de));ne.sort((Y,L)=>Y.layer-L.layer||Y.z-L.z)}for(let{node:de,childStyle:Y,position:L,rect:be}of ne)if(Y)C(de,me,!1,Y,L,be);else{n.globalAlpha=me;let pe=ps(n,de,W,g,y,U,P,V),xe=f?.within;xe&&!f.text&&pe&&Gn(W.color)&&(f.text=pe.some(ae=>Math.min(ae.right,xe.right)-Math.max(ae.left,xe.left)>No&&Math.min(ae.bottom,xe.bottom)-Math.max(ae.top,xe.top)>No))}};if(ue==="contents"){ee();return}let J=Ee??_(v);if(zo(J)||!P(J))return;let Me=W.backgroundImage;if(f){if(S)f.touched=!0;else if(!f.loose){let ne=v.style;f.loose=W.animationName!=="none"||Me!=="none"&&W.backgroundAttachment.includes("fixed")||!!ne&&!!(ne.transform||ne.translate||ne.rotate||ne.scale)}}let j={x:J.left-g,y:J.top-y,w:J.width,h:J.height},fe=Ms(W.clipPath,j);fe&&(n.save(),n.clip(fe));try{let ne=bs(W,j);ne?vs(n,j,ne,()=>N(v,W,Me,J,j,me,ee,ue==="inline")):N(v,W,Me,J,j,me,ee,ue==="inline")}finally{fe&&dr(n)}},T=(v,B,S,W)=>{let q=v.backgroundColor,Ee=Gn(q),ue=B!=="none",me=(Ee||ue)&&v.backgroundClip!=="text";if(me&&Ee&&(n.beginPath(),n.roundRect(S.x,S.y,S.w,S.h,W()),n.fillStyle=q,n.fill()),me&&ue){let ee={...S};o&&(ee.x=Math.max(S.x,o.left-g),ee.y=Math.max(S.y,o.top-y),ee.w=Math.min(S.x+S.w,o.right-g)-ee.x,ee.h=Math.min(S.y+S.h,o.bottom-y)-ee.y);let J=v.backgroundAttachment.includes("fixed")?{x:-g,y:-y,w:innerWidth,h:innerHeight}:S;n.save(),n.beginPath(),n.roundRect(S.x,S.y,S.w,S.h,W()),n.clip(),ms(n,v,J,ee,b),n.restore()}if(v.borderWidth!=="0px"){let ee=Ts.map(Y=>({width:parseFloat(v[`border${Y}Width`])||0,line:v[`border${Y}Style`],color:v[`border${Y}Color`]})),[J,Me,j,fe]=ee.map(Y=>Y.width),ne=ee.every(Y=>Y.width===J&&Y.line===ee[0].line&&Y.color===ee[0].color),ge=[[S.x,S.y],[S.x+S.w,S.y],[S.x+S.w,S.y+S.h],[S.x,S.y+S.h]],de=[[S.x+fe,S.y+J],[S.x+S.w-Me,S.y+J],[S.x+S.w-Me,S.y+S.h-j],[S.x+fe,S.y+S.h-j]];ee.forEach(({width:Y,line:L,color:be},pe)=>{if(!(!(Y>0)||L==="none"||!Gn(be)||ne&&pe>0)){if(n.save(),n.beginPath(),ne)n.roundRect(S.x+Y/2,S.y+Y/2,S.w-Y,S.h-Y,cs(W(),Y/2));else{let[xe,ae,Le,we]=[ge[pe],ge[(pe+1)%4],de[(pe+1)%4],de[pe]];Oo(W())&&(n.roundRect(S.x,S.y,S.w,S.h,W()),n.clip(),n.beginPath());for(let[le,K]of[Bn(xe,we),Bn(ae,Le),Bn(Le,ae),Bn(we,xe)])n.lineTo(le,K);n.clip(),n.beginPath();let nt=[(xe[0]+we[0])/2,(xe[1]+we[1])/2],je=[(ae[0]+Le[0])/2,(ae[1]+Le[1])/2];n.moveTo(...Bn(nt,je)),n.lineTo(...Bn(je,nt))}n.lineWidth=Y,n.strokeStyle=be,n.setLineDash(L==="dashed"?[4,3]:[]),n.stroke(),n.restore()}})}},N=(v,B,S,W,q,Ee,ue,me)=>{let ee,J=()=>ee??=Co(B,W.width,W.height),Me=/blur\(([\d.]+)px\)/.exec(B.backdropFilter);Me&&gs(n,q,J(),Number(Me[1])),n.globalAlpha=Ee;let j=me?v.getClientRects():void 0;if(j&&j.length>1){let ne=(B.boxDecorationBreak||B.getPropertyValue("-webkit-box-decoration-break"))==="clone",ge=B.direction==="rtl",de=0;for(let L of j)de+=L.width;let Y=0;for(let L of j){let be={x:L.left-g,y:L.top-y,w:L.width,h:L.height};n.save(),n.beginPath(),n.rect(be.x,be.y,be.w,be.h),n.clip(),ne||(be.x-=ge?de-Y-L.width:Y,be.w=de),Y+=L.width;let pe;T(B,S,be,()=>pe??=Co(B,be.w,be.h)),n.restore()}}else T(B,S,q,J);if(v instanceof SVGSVGElement){ds(n,v,B.color,q,b,i);return}if(v instanceof HTMLCanvasElement){v.settle?.(),v.width&&v.height&&Dn(v)&&n.drawImage(v,q.x,q.y,q.w,q.h);return}if(v instanceof HTMLImageElement){let ne=v.currentSrc||v.src;if(!ne)return;let ge=v.complete&&v.naturalWidth&&Dn(v,ne)?v:Io(ne);mr(ge,b)&&Dn(ge,ne)&&Fo(n,ge,ge.naturalWidth,ge.naturalHeight,q,J(),B);return}if(v instanceof HTMLVideoElement){v.readyState>=2&&v.videoWidth&&Dn(v,v.currentSrc)&&Fo(n,v,v.videoWidth,v.videoHeight,q,J(),B);return}if(!v.firstChild)return;let fe=v!==e&&B.overflow!=="visible"&&v!==document.body&&v!==document.documentElement;fe&&(n.save(),n.beginPath(),n.roundRect(q.x,q.y,q.w,q.h,J()),n.clip()),ue(),fe&&dr(n)};C(e,1);for(let v=0;v<R.length;v++){if(c){let B=_(R[v].element);if(!(B.right>c.left&&B.left<c.right&&B.bottom>c.top&&B.top<c.bottom))continue}C(R[v].element,R[v].opacity,!0)}n.globalAlpha=1}var qe={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Ss=120,ks=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Cs=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,Ca=.19;function As(n,e,r,l){let o=b=>b*n*Math.exp(-b/r)+e*Math.exp(-2*b/r);if(n*r/Math.E+e*Math.exp(-96/r)<Ca)return 0;if(o(l)>=Ca)return l;let c=Math.min(r,l);if(o(c)<Ca)return c;let h=l;for(let b=0;b<24;b++){let i=(c+h)/2;o(i)>=Ca?c=i:h=i}return h}var At,$o=!1,_n;function Vo(){if(_n!==void 0)return _n;_n=null;let n=document.createElement("canvas");n.width=n.height=1;let e=n.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),r=document.createElement("canvas"),l=r.getContext("2d");if(!e||!l)return null;let o=e.getExtension("KHR_parallel_shader_compile"),c=(f,x)=>{let g=e.createShader(f);return g?(e.shaderSource(g,x),e.compileShader(g),g):null},h=c(e.VERTEX_SHADER,ks),b=c(e.FRAGMENT_SHADER,Cs),i=e.createProgram();return!h||!b||!i?null:(e.attachShader(i,h),e.attachShader(i,b),e.linkProgram(i),e.flush(),n.addEventListener("webglcontextlost",()=>{Tn?.end(),At=_n=$o?null:void 0}),_n={canvas:n,gl:e,picture:r,ctx:l,program:i,shaders:[h,b],finished:()=>!o||!!e.getProgramParameter(i,o.COMPLETION_STATUS_KHR)},_n)}function Yo(){if(At!==void 0)return At;At=null;let n=Vo();if(!n)return null;let{canvas:e,gl:r,picture:l,ctx:o,program:c}=n;if(!r.getProgramParameter(c,r.LINK_STATUS)){for(let i of n.shaders)r.getShaderParameter(i,r.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",r.getShaderInfoLog(i));return null}r.useProgram(c),r.bindBuffer(r.ARRAY_BUFFER,r.createBuffer()),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),r.STATIC_DRAW);let h=r.getAttribLocation(c,"aPos");r.enableVertexAttribArray(h),r.vertexAttribPointer(h,2,r.FLOAT,!1,0,0),r.uniform1i(r.getUniformLocation(c,"uPage"),0);let b={};for(let i of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR","uKeepSoft"])b[i]=r.getUniformLocation(c,i);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-glass-gather",""),e.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",At={canvas:e,gl:r,at:b,tex:null,tw:0,th:0,picture:l,ctx:o},At}var pr={wait:2e3,again:100,calm:1e3,most:4e3},Fs=["pointermove","pointerdown","touchmove","wheel","scroll","keydown"];function gr(n,e=0){let r=0,l=0,o=0,c=performance.now(),h=new AbortController,b=()=>{window.clearTimeout(r),l&&cancelIdleCallback(l),h.abort()},i=g=>{if(document.hidden)return addEventListener("visibilitychange",x,{once:!0,signal:h.signal});let y=performance.now(),R=!g||g.timeRemaining()>20||y-o>pr.most;n(R&&y-c>pr.calm)?f(pr.again):b()},f=g=>{r=window.setTimeout(()=>{typeof requestIdleCallback=="function"?l=requestIdleCallback(i,{timeout:2e3}):i()},g)},x=()=>{o=performance.now()+e,f(e)};for(let g of Fs)addEventListener(g,()=>{c=performance.now()},{capture:!0,passive:!0,signal:h.signal});return x(),b}var tn=null,Ls=["scroll","load","input","change","toggle","pointerover","pointerdown","focusin","focusout","keydown","animationstart","transitionrun","fullscreenchange"];function Ps(n,e,r){let l=f=>{let x=f instanceof Element?f:f instanceof Node?f.parentElement:null;for(;x;x=x.parentElement)if(x===e||r(x))return!1;return!0},o=f=>f.some(x=>x.type==="attributes"&&x.attributeName?.startsWith("data-glass")||x.type==="childList"&&[...x.addedNodes,...x.removedNodes].every(g=>g instanceof Element&&g.hasAttribute("data-glass-skip"))?!1:l(x.target)),c=new AbortController,h=()=>{b.disconnect(),c.abort(),tn===i&&(tn=null)},b=new MutationObserver(f=>{o(f)&&h()}),i={key:n,keep:e,fresh:()=>!o(b.takeRecords()),drop:h};b.observe(document.documentElement,{subtree:!0,childList:!0,characterData:!0,attributes:!0});for(let f of Ls)addEventListener(f,x=>{l(x.target)&&h()},{capture:!0,passive:!0,signal:c.signal});document.fonts?.addEventListener("loadingdone",h,{signal:c.signal}),tn=i}var Tn=null,br=1e4,Bs=0,Ho=()=>{};function Ds(){Ho(),At&&(Ho=gr(n=>!At||Tn||tn||Bs?!1:n?(At.gl.deleteTexture(At.tex),At.tex=null,At.canvas.height=1,!1):!0,br))}function Us(n,e,r,l,o){if(!Gs())return null;let c=ta(),h=Yo();if(!c||!h)return null;let{canvas:b,gl:i,at:f,picture:x,ctx:g}=h,y=Math.max(120,e.span??qe.span),R=y*qe.reach,P=Math.max(0,Math.floor(n.x-R)),U=Math.max(0,Math.ceil(e.above??0),Math.floor(n.y-R)),V=Math.min(innerWidth,Math.ceil(n.x+R)),_=Math.min(innerHeight,Math.ceil(n.y+R)),X=V-P,C=_-U;if(X<8||C<8)return null;let T=Math.min(2,devicePixelRatio||1),N=Tn?.gather??0;Tn?.end();let v=K=>K.hasAttribute("data-glass-skip")||!!e.skip?.(K),B=!1,S=()=>{B||o?.(),B=!0,tn?.drop()},W=()=>{B=!1,g.setTransform(T,0,0,T,0,0),g.fillStyle=Ln(document.body),g.fillRect(0,0,X,C),ka(g,document.body,{origin:{left:P,top:U},region:{left:P,top:U,right:V,bottom:_},skip:v,onStale:S}),i.texSubImage2D(i.TEXTURE_2D,0,0,0,i.RGBA,i.UNSIGNED_BYTE,x),i.generateMipmap(i.TEXTURE_2D)},q=()=>document.getAnimations().some(K=>{if(K.playState!=="running")return!1;let Z=K.effect?.target;if(!Z)return!1;for(let Be=Z;Be;Be=Be.parentElement)if(v(Be))return!1;let Pe=Z.getBoundingClientRect();return Pe.width>0&&Pe.height>0&&Pe.right>P&&Pe.left<V&&Pe.bottom>U&&Pe.top<_}),Ee=Math.round(X*T),ue=Math.round(C*T);for(let K of[x,b])K.width!==Ee&&(K.width=Ee),K.height!==ue&&(K.height=ue);b.style.left=`${P}px`,b.style.top=`${U}px`,b.style.width=`${X}px`,b.style.height=`${C}px`,i.viewport(0,0,b.width,b.height),i.activeTexture(i.TEXTURE0);let me=[P,U,X,C,T,scrollX,scrollY,Ln(document.body)].join(),ee=!o&&!!h.tex&&tn?.key===me&&tn.keep===e.keep&&tn.fresh()&&!q();tn?.drop(),!h.tex||h.tw!==x.width||h.th!==x.height?(h.tex&&i.deleteTexture(h.tex),h.tex=i.createTexture(),i.bindTexture(i.TEXTURE_2D,h.tex),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texStorage2D(i.TEXTURE_2D,Math.floor(Math.log2(Math.max(x.width,x.height)))+1,i.RGBA8,x.width,x.height),h.tw=x.width,h.th=x.height):i.bindTexture(i.TEXTURE_2D,h.tex),ee||W(),o&&!B&&!q()&&![...document.querySelectorAll("video, canvas")].some(K=>K!==b&&!e.keep?.contains(K)&&!K.closest("[data-glass-skip]"))&&Ps(me,e.keep,v);let J=performance.now(),Me=z(y/600,.25,1),j=.5*R/Math.sqrt(qe.tight);i.uniform2f(f.uRes,X,C),i.uniform1f(f.uDpr,T),i.uniform2f(f.uO,n.x-P,n.y-U),i.uniform1f(f.uSpan,y),i.uniform1f(f.uReach,R),i.uniform1f(f.uScale,Me),i.uniform1f(f.uWidth,j);let fe=qe.pull,ne=qe.falloff*y,ge=(e.haze??qe.haze)*Me;i.uniform2f(f.uLean,fe,qe.falloff),i.uniform4f(f.uWave,e.haze??qe.haze,qe.crest,qe.trough,qe.wake),i.uniform1f(f.uSplit,qe.split);let de=e.keep&&parseFloat(getComputedStyle(e.keep).borderTopLeftRadius)||0,Y=Math.max(0,e.soft??0),L="",be=()=>{let K=e.keep?.getBoundingClientRect(),Z=K?`${K.left},${K.top},${K.width},${K.height}`:"";if(!K||Z===L)return;L=Z,i.uniform4f(f.uKeep,K.left+K.width/2-P,K.top+K.height/2-U,K.width/2,K.height/2),i.uniform1f(f.uKeepR,Math.min(K.width/2,K.height/2,de));let Pe=e.keep instanceof HTMLElement&&e.keep.offsetWidth?K.width/e.keep.offsetWidth:1;i.uniform1f(f.uKeepSoft,Y*Pe)};i.uniform4f(f.uKeep,0,0,0,0),i.uniform1f(f.uKeepR,0),i.uniform1f(f.uKeepSoft,0),be();let pe=performance.now(),xe=!1,ae=()=>{},Le=()=>{xe||(xe=!0,ae(),removeEventListener("scroll",we,{capture:!0}),removeEventListener("resize",Le),b.remove(),Tn===nt&&(Tn=null),o||Ds())},we=()=>{l?.()||Le()},nt={end:Le,gather:N};Tn=nt;let je=!0,le=()=>{if(xe)return!1;let K=performance.now();l?.()||(B?W():K-J>=Ss&&(J=K,q()&&W())),e.keep?.isConnected&&!l?.()&&be();let Z=r(K-pe,N,R);if(!Z)return Le(),!1;nt.gather=Z.gather;let Pe=Z.ring>0?R:As(Math.abs(Z.gather)*fe,Math.abs(Z.haze)*ge,ne,R);if(Pe<=0)return je||(je=!0,i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT)),!0;je=!1,i.uniform1f(f.uGather,Z.gather),i.uniform1f(f.uHaze,Z.haze),i.uniform1f(f.uFront,Z.front),i.uniform1f(f.uRing,Z.ring),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT);let Be=Math.max(0,Math.floor((n.x-P-Pe-1)*T)),bt=Math.min(b.width,Math.ceil((n.x-P+Pe+1)*T)),at=Math.max(0,Math.floor((n.y-U-Pe-1)*T)),xt=Math.min(b.height,Math.ceil((n.y-U+Pe+1)*T)),Ze=bt-Be<b.width||xt-at<b.height;return Ze&&(i.enable(i.SCISSOR_TEST),i.scissor(Be,b.height-xt,Math.max(0,bt-Be),Math.max(0,xt-at))),i.drawArrays(i.TRIANGLES,0,3),Ze&&i.disable(i.SCISSOR_TEST),!0};return addEventListener("scroll",we,{capture:!0,passive:!0}),addEventListener("resize",Le),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),document.body.appendChild(b),ae=c.drive(le),{end:Le,canvas:b}}function Gs(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches||!ta()?!1:($o=!0,!!Yo())}var Ko=()=>{let n=Vo();return!n||n.finished()};var qo=2;function jo(n,e={}){let r=0,l=0,o=0,c=0,h=!1,b=Us(n,e,(i,f,x)=>({gather:r,haze:l,front:o*x,ring:c}),()=>h);return b&&{lean:(i,f=i)=>{r=z(i,0,qo),l=z(f)},ripple:(i,f)=>{o=z(i),c=z(f,0,qo)},still:()=>{h=!0},end:b.end,canvas:b.canvas}}var ra={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};var Qo={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}};function _s(n){for(let e in ra)if(ra[e]===n)return Qo[e];return n}var zn={colour:.6,blur:.35,trail:.5};function ei(n){let e={...n};return e.strength*=zn.colour,e.rimStrength*=zn.colour,e.hairlineOpacity*=zn.colour,e.gatherGlow*=zn.colour,e.blur*=zn.blur,e.blurBehind*=zn.trail,(n.palette===ra.mono||n.palette===Qo.mono)&&(e.hairlineOpacity=0),e.palette=_s(n.palette),e}function ti(n){let e={type:n,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:ra.colorful};return n!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:ra.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function vr(n){return n.anticipation+Math.max(n.travel*.6,n.linger+n.rimFade,n.linger+n.hairlineLinger+n.hairlineFade,n.particleLife)}function wr(n,e,r,l){let o=(c,h,b)=>{let i=1-c;return 3*i*i*c*h+3*i*c*c*b+c*c*c};return c=>{if(c<=0)return 0;if(c>=1)return 1;let h=0,b=1;for(let i=0;i<24;i++){let f=(h+b)/2;o(f,n,r)<c?h=f:b=f}return o((h+b)/2,e,l)}}var ni=wr(.22,1,.36,1),aa=[.22,1,.36,1],Zo=ni;function zs(n){let e=n.easeX1??.22,r=n.easeY1??1,l=n.easeX2??.36,o=n.easeY2??1;return e===.22&&r===1&&l===.36&&o===1?ni:((e!==aa[0]||r!==aa[1]||l!==aa[2]||o!==aa[3])&&(aa=[e,r,l,o],Zo=wr(Math.min(Math.max(e,0),1),r,Math.min(Math.max(l,0),1),o)),Zo)}var Jo=wr(.42,0,.58,1),tt=(n,e,r)=>{let l=Math.min(Math.max((r-n)/(e-n),0),1);return l*l*(3-2*l)};function yr(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var Nn=60,Ns=1.4,Os=.22,Is=.5,Ws=100,Xs=.45,Hs=.2,qs=.55;function ai(n,e,r,l,o,c,h){let b=vr(o),i=Math.min(Math.max(n,0),1)*b,f=i-o.anticipation,x=tt(0,Math.max(o.anticipation,.001),i),g=Math.min(Math.max(f/o.travel,0),1),y=zs(o)(g),R=o.type==="center",P=o.type==="horizontal",U=R?1:Ns,V=e.x+e.w/2,_=e.y+e.h/2,X=Math.min(e.w,e.h)/2,C=P?e.h:e.w,T=R?0:Math.max(0,C/2-X),N=P?Math.PI/2:0,v=Math.cos(N),B=Math.sin(N),S=0;if(!R&&c){let pe=P?c.y-_:c.x-V;S=Math.min(Math.max(pe/Math.max(C/2,1),-1),1)}let W=S*C/2*o.orientation,q=S*o.orientation*Xs,Ee=N+q,ue=tt(0,.45,y),me=Math.cos(Ee),ee=Math.sin(Ee),J=0;for(let pe=0;pe<4;pe++){let xe=(pe&1?r:0)-V-W*v,ae=(pe&2?l:0)-_-W*B;J=Math.max(J,Math.hypot((me*xe+ee*ae)*U,-ee*xe+me*ae))}let Me=J+(o.swell+Nn)*U,j=1-tt(Hs,qs,g),fe=X+Math.max(o.launchGap,0),ne=f<0?fe+o.inhale*(1-x):fe+(Me+Ws-fe)*y,ge=Math.min(Is*Math.max(o.gatherGlow,0),1),de=X-o.rimSoftness,Y=J+(o.rimSoftness+o.swell)*U,L=h??yr(),be=tt(0,.1,y);return L.ox=V+W*be*v,L.oy=_+W*be*B,L.tilt=N+q*be,L.spine=T*(1-ue),L.radius=ne,L.moved=y,L.squash=1+(U-1)*tt(0,.5,y),L.time=i,L.energy=tt(0,.05,g)*j,L.swell=o.swell*tt(0,.3,y),L.width=r,L.height=l,L.gravity=o.pull*x*(1-tt(0,Os,f)),L.glow=f<0?ge*x:(ge+(1-ge)*tt(0,.07,g))*j,L.clearRadius=de+(Y-de)*Jo((f-o.linger)/Math.max(o.rimFade,.01)),L.hairClearRadius=de+(Y-de)*Jo((f-o.linger-o.hairlineLinger)/Math.max(o.hairlineFade,.01)),L.rim=o.rimStrength*tt(0,.1,g)*(1-tt(.9,1,i/b)),L.sparkle=tt(0,Math.max(o.anticipation,.001)*.35,i),L.flying=Math.max(f,0),L.launched=f>0,L.hasCleared=ne>Me,L.ring=R,L.sideways=P,L.hold=R?X:0,L}var Rn=7,$s=new Float32Array(Rn*3),xr=(n,e,r)=>{let l=Math.sin(n*e+r)*43758.5453;return l-Math.floor(l)};function Er(n,e,r,l,o){let c=Math.max(e/2-l,0),h=Math.max(r/2-l,0),b=4*(c+h+.5*Math.PI*l),i=$s;for(let f=0;f<Rn;f++){let x=xr(f,12.9898,1.3),g=xr(f,78.233,4.1),y=xr(f,39.425,2.7),R=b*(f+.35*x)/Rn+n*(-22+44*g)*(1+2*o),P=b/Rn*(.2+.25*y),U=(.25+.3*o)*Math.sin(n*(1.1+1.2*x)*(1+o)+f*2.4);i[f*3]=R,i[f*3+1]=P,i[f*3+2]=(.2+2.6*g)*(1+U)}return i}var Vs=.22,Ys=.3,Aa=(n,e,r)=>{let l=Math.sin(n*12.9898+e*78.233+r*37.719)*43758.5453;return l-Math.floor(l)};function ri(n){let e=[];for(let r=0;r<Math.round(n.particleCount);r++){let l=r+1,o=h=>l*h%1,c=o(.5497004779);e.push({index:l,column:(o(.7548776662)*2-1)*.92,heading:o(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(o(.8191725134)),drift:15+50*o(.6710436067),sway:3+11*o(.4142135624),swayRate:2.5+3.5*o(.7320508076),twinkleRate:8+12*o(.2360679775),phase:o(.6180339887)*2*Math.PI,life:n.particleLife*(.4+.6*o(.6457513111)),size:n.particleSize*(.55+.45*c*c),brightness:.3+.7*o(.6055512755),hop:.16+.14*o(.1231056256),hopOffset:o(.472135955)})}return e}function oi(n,e,r,l,o={x:0,y:0,a:0}){let c=.5+.5*Math.sin(e.time*n.twinkleRate+n.phase),h=n.brightness*(.7+.3*c),b=Math.min(Math.max(l.particleSpread,0),1),i=r.x+r.w/2,f=r.y+r.h/2;if(!e.launched){let C=e.time/n.hop+n.hopOffset,T=Math.floor(C),N=C-T,v=tt(0,.25,N)*(1-tt(.55,1,N)),B=1-tt(l.anticipation*.75,l.anticipation,e.time),S=e.sparkle*v*B*h*l.gatherDots;if(e.ring){let L=Aa(n.index,T,1)*2*Math.PI,be=Math.min(r.w,r.h)/2+l.particleGap+l.particleFlight,xe=be+Math.max(l.particleReach-be,0)*Aa(n.index,T,2)-l.particleFlight*N*N;return o.x=i+Math.cos(L)*xe,o.y=f+Math.sin(L)*xe,o.a=S,o}let W=(e.sideways?r.h:r.w)/2,q=(e.sideways?r.w:r.h)/2,Ee=(Aa(n.index,T,1)*2-1)*(W+24),ue=l.particleGap+l.particleFlight,me=ue+Math.max(l.particleReach-ue,0)*Aa(n.index,T,2),ee=Math.min(r.w,r.h)/2,J=q+me,Me=Math.min(Math.max(Ee,-W+ee),W-ee),j=e.sideways?i+J:i+Ee,fe=e.sideways?f+Ee:f-J,ne=(e.sideways?i+q:i+Me)-j,ge=(e.sideways?f+Me:f-q)-fe,de=Math.max(Math.hypot(ne,ge),1),Y=l.particleFlight*N*N;return o.x=j+ne/de*Y,o.y=fe+ge/de*Y,o.a=S,o}let g=(1-tt(n.life*.55,n.life,e.flying))*h,y=n.sway*Math.sin(n.swayRate*e.flying+n.phase)*Math.min(e.flying/.25,1);if(e.ring){let C=Math.min(r.w,r.h)/2,T=C+((e.radius-C)*n.pace+n.drift*e.flying)*b,N=Math.cos(n.heading),v=Math.sin(n.heading);return o.x=e.ox+N*T-v*y,o.y=e.oy+v*T+N*y,o.a=g,o}let R=Math.min(r.w,r.h)/2,P=1+Vs*e.moved*n.pace*b,U=n.column*(e.sideways?r.h:r.w)/2*P+y,V=(R+(e.radius-R)*n.pace*b)*(1-Ys*n.column*n.column)+n.drift*e.flying*b,_=Math.cos(e.tilt),X=Math.sin(e.tilt);return o.x=e.ox+_*U+X*V,o.y=e.oy+X*U-_*V,o.a=g,o}function Fa(n){let e=i=>{let f=i/255;return f<=.04045?f/12.92:Math.pow((f+.055)/1.055,2.4)},[r,l,o]=[e(n[0]),e(n[1]),e(n[2])],c=Math.cbrt(.4122214708*r+.5363325363*l+.0514459929*o),h=Math.cbrt(.2119034982*r+.6806995451*l+.1073969566*o),b=Math.cbrt(.0883024619*r+.2817188376*l+.6299787005*o);return[.2104542553*c+.793617785*h-.0040720468*b,1.9779984951*c-2.428592205*h+.4505937099*b,.0259040371*c+.7827717662*h-.808675766*b]}var Mr=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Ks=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,js=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Zs=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[${Rn}];
out vec4 outColor;

const float coverZone = ${Nn.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${Rn}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // \u2500\u2500\u2500 The two screens, through the swell (waveLens) \u2500\u2500\u2500
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // \u2500\u2500\u2500 The colour (waveBand) \u2500\u2500\u2500
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition \u2014
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,Js=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,Qs=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
uniform float uLight;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  // white particles on a dark surface, near-black on a light one
  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);
}`;function ii(n,e,r){let l=n.createShader(e);return n.shaderSource(l,r),n.compileShader(l),l}function La(n,e,r){let l=n.createProgram();n.attachShader(l,ii(n,n.VERTEX_SHADER,e)),n.attachShader(l,ii(n,n.FRAGMENT_SHADER,r)),n.bindAttribLocation(l,0,"aPos"),n.bindAttribLocation(l,0,"aDot"),n.linkProgram(l);let o=new Map;return{p:l,loc:h=>(o.has(h)||o.set(h,n.getUniformLocation(l,h)),o.get(h))}}var el=["uC0","uC1","uC2","uR0","uR1","uR2"],Sn=7;function si(n){let e=n;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}var Pa=class{constructor(e,r={}){this.canvas=e;this.alpha=!!r.alpha;let l=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!l,this.gl=l,!l){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null,this.beside=null;return}this.beside=l.getExtension("KHR_parallel_shader_compile"),this.main=La(l,Mr,Zs),this.blur=La(l,Mr,Ks),this.copy=La(l,Mr,js),this.dot=La(l,Js,Qs),this.quad=l.createBuffer(),l.bindBuffer(l.ARRAY_BUFFER,this.quad),l.bufferData(l.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),l.STATIC_DRAW),this.dots=l.createBuffer(),l.flush()}canvas;gl;quad;dots;main;blur;copy;dot;beside;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get compiled(){let e=this.beside;return!e||[this.main,this.blur,this.copy,this.dot].every(r=>this.gl.getProgramParameter(r.p,e.COMPLETION_STATUS_KHR))}check(){let e=this.gl;for(let{p:r}of[this.main,this.blur,this.copy,this.dot]){if(e.getProgramParameter(r,e.LINK_STATUS)){e.getUniformLocation(r,"uTex");continue}for(let l of e.getAttachedShaders(r)??[])if(!e.getShaderParameter(l,e.COMPILE_STATUS))throw new Error(`shader: ${e.getShaderInfoLog(l)}`);throw new Error(e.getProgramInfoLog(r)||(e.isContextLost()?"context lost":"link"))}}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,r,l,o=!1){let c=this.gl,h=c.createTexture();return c.bindTexture(c.TEXTURE_2D,h),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l?c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,l):c.texImage2D(c.TEXTURE_2D,0,c.RGBA,e,r,0,c.RGBA,c.UNSIGNED_BYTE,null),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,o?c.LINEAR_MIPMAP_LINEAR:c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),o&&c.generateMipmap(c.TEXTURE_2D),h}target(e,r){let l=this.gl,o=this.texture(e,r),c=l.createFramebuffer();return l.bindFramebuffer(l.FRAMEBUFFER,c),l.framebufferTexture2D(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,o,0),{tex:o,fb:c,w:e,h:r}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){let r=this.gl;r.useProgram(e.p),r.bindBuffer(r.ARRAY_BUFFER,this.quad),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0),r.drawArrays(r.TRIANGLE_STRIP,0,4)}blurred(e,r,l,o,c){let h=this.gl,b=r/this.sizePt.w,i=o*b,f=Math.max(1,Math.round(i/5)),x=Math.max(1,Math.round(r/f)),g=Math.max(1,Math.round(l/f)),y=c;(!y||y.w!==x||y.h!==g)&&(this.drop(y),y=this.target(x,g));let R=this.scratch(x,g);h.viewport(0,0,x,g),h.bindFramebuffer(h.FRAMEBUFFER,y.fb),h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D,e),h.useProgram(this.copy.p),h.uniform1i(this.copy.loc("uTex"),0),h.uniform1f(this.copy.loc("uLod"),Math.log2(f)),this.quadDraw(this.copy);let P=i/f;return h.useProgram(this.blur.p),h.uniform1i(this.blur.loc("uTex"),0),h.uniform1f(this.blur.loc("uSigma"),Math.max(P,.01)),h.bindFramebuffer(h.FRAMEBUFFER,R.fb),h.bindTexture(h.TEXTURE_2D,y.tex),h.uniform2f(this.blur.loc("uStep"),1/x,0),this.quadDraw(this.blur),h.bindFramebuffer(h.FRAMEBUFFER,y.fb),h.bindTexture(h.TEXTURE_2D,R.tex),h.uniform2f(this.blur.loc("uStep"),0,1/g),this.quadDraw(this.blur),h.bindFramebuffer(h.FRAMEBUFFER,null),y}scratches=new Map;scratch(e,r){let l=`${e}x${r}`,o=this.scratches.get(l);if(!o){for(let[c,h]of this.scratches){if(this.scratches.size<2)break;this.drop(h),this.scratches.delete(c)}o=this.target(e,r),this.scratches.set(l,o)}return o}setScreen(e,r,l,o,c="content"){if(!this.ok)return;let h=this.gl,{w:b,h:i}=si(e);this.sizePt.w=r,this.sizePt.h=l;let f=this.screens[c];f&&(f.w!==b||f.h!==i)&&(this.dropScreen(f),f=null),f?(h.bindTexture(h.TEXTURE_2D,f.sharp),h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),h.texSubImage2D(h.TEXTURE_2D,0,0,0,h.RGBA,h.UNSIGNED_BYTE,e),h.generateMipmap(h.TEXTURE_2D)):f={sharp:this.texture(b,i,e,!0),near:null,far:null,w:b,h:i},f.near=this.blurred(f.sharp,f.w,f.h,Sn,f.near),f.far=this.blurred(f.sharp,f.w,f.h,Math.max(o,Sn),f.far),this.screens[c]=f,this.farBlur=o}setSize(e,r){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(r,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,r,l,o){if(!this.ok)return;let c=this.screens[e];if(!c)return;let{w:h,h:b}=si(r);if(l<0||o<0||l+h>c.w||o+b>c.h)return;let i=this.gl;i.bindTexture(i.TEXTURE_2D,c.sharp),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.texSubImage2D(i.TEXTURE_2D,0,l,o,i.RGBA,i.UNSIGNED_BYTE,r),i.generateMipmap(i.TEXTURE_2D)}reblur(e){if(!this.ok)return;let r=this.screens[e];r&&(r.near=this.blurred(r.sharp,r.w,r.h,Sn,r.near),r.far=this.blurred(r.sharp,r.w,r.h,Math.max(this.farBlur,Sn),r.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(let r of[this.screens.content,this.screens.revealed])r&&(r.far=this.blurred(r.sharp,r.w,r.h,Math.max(e,Sn),r.far))}}clear(){if(!this.ok)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,r,l,o,c={}){if(!this.ok)return;let h=this.screens.content;if(!h&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}let b=c.same?h:this.screens.revealed??h,i=this.gl,f=this.canvas.width,x=this.canvas.height;i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,f,x),i.disable(i.BLEND);let g=this.main;i.useProgram(g.p);let y=h?null:this.blankTexture();for(let T=0;T<6;T++){let N=T<3?h:b,v=N?T%3===0?N.sharp:T%3===1?N.near.tex:N.far.tex:y;i.activeTexture(i.TEXTURE0+T),i.bindTexture(i.TEXTURE_2D,v),i.uniform1i(g.loc(el[T]),T)}i.uniform2f(g.loc("uSize"),this.sizePt.w,this.sizePt.h),i.uniform2f(g.loc("uPx"),f,x);let R=!!e;if(i.uniform1i(g.loc("uLive"),R?1:0),!e){i.uniform1i(g.loc("uRevealed"),0),this.quadDraw(g);return}let P=h?Math.min(Math.max(c.gain??1,0),1):0,U=e.energy*P,V=e.gravity*P,_=this.field;_[0]=e.ox,_[1]=e.oy,_[2]=e.spine,_[3]=e.radius,_[4]=e.squash,_[5]=e.time,_[6]=U,_[7]=e.swell,_[8]=e.width,_[9]=e.height,_[10]=V,_[11]=e.glow,_[12]=e.clearRadius,_[13]=e.rim,_[14]=e.tilt,_[15]=e.ring?1:0,_[16]=e.hold,_[17]=e.launched?1:0,_[18]=e.hairClearRadius,i.uniform1fv(g.loc("uF"),_);let X=U>0;i.uniform1i(g.loc("uContent"),e.hasCleared?0:1),i.uniform1i(g.loc("uRevealed"),e.launched?1:0),i.uniform1i(g.loc("uLens"),X||V>0?1:0),i.uniform1i(g.loc("uSame"),c.same||b===h?1:0),i.uniform1i(g.loc("uRound"),c.round?1:0),i.uniform1f(g.loc("uFloor"),Math.min(Math.max(c.floor??(this.alpha?0:1),0),1)),i.uniform1f(g.loc("uRelease"),Math.max(c.release??0,0)),i.uniform1f(g.loc("uAmplitude"),r.amplitude),i.uniform1f(g.loc("uLensWidth"),r.lensWidth),i.uniform1f(g.loc("uAberration"),r.aberration),i.uniform1f(g.loc("uBlur"),X?Math.max(r.blur,Sn):0),i.uniform1f(g.loc("uBlurAhead"),r.blurAhead),i.uniform1f(g.loc("uBlurBehind"),r.blurBehind),i.uniform1f(g.loc("uNear"),Sn);let C=Math.min(r.palette.colors.length,9);if(this.palKey!==r.palette){this.palKey=r.palette;for(let T=0;T<C;T++)this.pal.set(Fa(r.palette.colors[T]),T*3);this.ahead.set(Fa(r.palette.ahead)),this.behind.set(Fa(r.palette.behind))}if(i.uniform3fv(g.loc("uPal"),this.pal),i.uniform1i(g.loc("uPalCount"),Math.max(C,1)),i.uniform3fv(g.loc("uAhead"),this.ahead),i.uniform3fv(g.loc("uBehind"),this.behind),i.uniform1f(g.loc("uLead"),r.lead),i.uniform1f(g.loc("uTail"),r.tail),i.uniform1f(g.loc("uStrength"),r.strength),i.uniform1f(g.loc("uRimWidth"),r.rimWidth),i.uniform1f(g.loc("uRimSoftness"),r.rimSoftness),i.uniform1f(g.loc("uCorner"),r.cornerRadius),i.uniform1f(g.loc("uUneven"),r.rimUnevenness),i.uniform1f(g.loc("uPulse"),r.rimPulse),i.uniform1f(g.loc("uHairW"),r.hairlineWidth),i.uniform1f(g.loc("uHairO"),r.hairlineOpacity),i.uniform1f(g.loc("uHairWhite"),r.hairlineWhite),i.uniform1f(g.loc("uLight"),c.light?1:0),i.uniform3fv(g.loc("uLumps"),l),this.quadDraw(g),o&&o.count>0){let T=this.dot;i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),i.useProgram(T.p),i.uniform2f(T.loc("uSize"),this.sizePt.w,this.sizePt.h);let N=f/this.sizePt.w;i.uniform1f(T.loc("uScale"),N),i.uniform1f(T.loc("uLight"),c.light?1:0),i.uniform1f(T.loc("uPoint"),Math.ceil((r.particleSize+1)*N)+2),i.bindBuffer(i.ARRAY_BUFFER,this.dots),this.dotsSize<o.data.length&&(i.bufferData(i.ARRAY_BUFFER,o.data.byteLength,i.DYNAMIC_DRAW),this.dotsSize=o.data.length),i.bufferSubData(i.ARRAY_BUFFER,0,o.data,0,o.count*3),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,3,i.FLOAT,!1,0,0),i.drawArrays(i.POINTS,0,o.count),i.disable(i.BLEND)}}prime(e,r,l,o,c={}){if(!this.ok)return;let h=this.gl;h.enable(h.SCISSOR_TEST),h.scissor(0,0,1,1),this.render(e,r,l,o,c),h.disable(h.SCISSOR_TEST),this.clear(),h.flush()}dispose(){if(!this.ok)return;let e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(let r of this.scratches.values())this.drop(r);this.scratches.clear();for(let r of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(r.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}};var tl=["top","bottom","left","right","center"],ui={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},nl=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep][data-sweep-live] { view-transition-name: none !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,ci=200,Tr=["pointerdown","wheel","keydown"],al=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,rl=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`,fn;function ol(){if(fn!==void 0)return fn;fn=null;let n=document.createElement("canvas"),e=n.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0,depth:!1,stencil:!1});if(!e)return null;let r=(i,f)=>{let x=e.createShader(i);return x?(e.shaderSource(x,f),e.compileShader(x),x):null},l=r(e.VERTEX_SHADER,al),o=r(e.FRAGMENT_SHADER,rl),c=e.createProgram();if(!l||!o||!c)return null;if(e.attachShader(c,l),e.attachShader(c,o),e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",e.getShaderInfoLog(o)),null;e.useProgram(c),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let h=e.getAttribLocation(c,"a");e.enableVertexAttribArray(h),e.vertexAttribPointer(h,2,e.FLOAT,!1,0,0);let b={};for(let i of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])b[i]=e.getUniformLocation(c,i);return n.setAttribute("aria-hidden","true"),n.setAttribute("data-glass-skip",""),n.setAttribute("data-sweep-band",""),n.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",n.addEventListener("webglcontextlost",()=>{n.remove(),fn=void 0}),fi(),fn={canvas:n,gl:e,at:b,hue:Math.random()*.4,born:performance.now()},fn}function fi(){if(document.querySelector("style[data-sweep-css]"))return;let n=document.createElement("style");n.setAttribute("data-sweep-css",""),n.textContent=nl,document.head.appendChild(n)}function Da(n){let e=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),r=e.nextNode();for(;r;){let l=!0;if(!n.has(r)&&!r.hasAttribute("data-glass-gather")&&!r.hasAttribute("data-sweep-band")){let o=getComputedStyle(r),c=o.getPropertyValue("view-transition-name");c&&c!=="none"&&(r.setAttribute("data-sweep-unnamed",""),n.add(r)),l=o.display!=="none"}r=l?e.nextNode():il(e)}}function il(n){do if(n.nextSibling())return n.currentNode;while(n.parentNode());return null}function di(n){for(let e of n)e.removeAttribute("data-sweep-unnamed");n.clear()}var qt,sl=393*852,ll=9e6,ul={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function cl(){if(qt!==void 0)return qt;qt=null;let n=document.createElement("canvas");n.width=n.height=1;let e=new Pa(n,{alpha:!0});if(!e.ok)return null;n.setAttribute("aria-hidden","true"),n.setAttribute("data-glass-skip",""),n.setAttribute("data-sweep-band",""),n.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let r=()=>{let o=document.createElement("canvas");return o.setAttribute("aria-hidden","true"),o.setAttribute("data-glass-skip",""),o.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",o},l={canvas:n,renderer:e,pictures:[r(),r()],cut:null};n.addEventListener("webglcontextlost",()=>{n.remove();for(let o of l.pictures)o.remove();qt=void 0}),fi();try{let o=document.createElement("style");o.setAttribute("data-sweep-cut",""),document.head.appendChild(o);let c=o.sheet;c&&(c.insertRule("html[data-sweep]::view-transition-old(root) {}",0),c.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),l.cut=[c.cssRules[0],c.cssRules[1]])}catch{}return qt=l,l}function fl(n){if(n.sure)return!0;try{return n.renderer.check(),n.sure=!0}catch(e){return n.renderer.lost||(console.warn("[sweep] the wave could not be made",e),qt=null),!1}}var li=()=>{};function hi(){li(),li=gr(n=>dn?!1:!n||Rr?!0:(qt&&(qt.renderer.clearScreen("content"),qt.renderer.clearScreen("revealed"),qt.canvas.height=1),fn&&(fn.canvas.height=1),!1),br)}var dl=n=>{let[e,r,l]=pi(n);return[e*255,r*255,l*255]},Ba=(n,e,r)=>[n[0]+(e[0]-n[0])*r,n[1]+(e[1]-n[1])*r,n[2]+(e[2]-n[2])*r];function hl(n,e){if(n){let[l,o,c,h]=[0,1,2,3].map(b=>dl(n[b%n.length]));return{colors:[o,c,l,h,o,Ba(c,h,.5),Ba(o,l,.5)],ahead:h,behind:l}}let r=l=>[0,1,2].map(o=>z(e.a[o]+e.b[o]*Math.cos(2*Math.PI*(e.c[o]*l+e.d[o])))*255);return{colors:[0,1,2,3,4,5,6].map(l=>r(l/7)),ahead:Ba(r(.2),[255,255,255],.45),behind:Ba(r(.7),[0,0,0],.3)}}var kn=null;function ml(n){if(!kn){let c=document.createElement("canvas");c.width=c.height=1,kn=c.getContext("2d",{willReadFrequently:!0})}if(!kn)return!1;kn.clearRect(0,0,1,1),kn.fillStyle=n,kn.fillRect(0,0,1,1);let[e,r,l]=kn.getImageData(0,0,1,1).data,o=c=>(c/=255)<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4);return .2126*o(e)+.7152*o(r)+.0722*o(l)>.3}function pl({point:n,keep:e,under:r,span:l,above:o,work:c,change:h,S:b,from:i,colors:f,taken:x,engine:g,w:y}){dn=!0;let R=e instanceof HTMLElement?e:null,P=R?.contains(document.activeElement)?document.activeElement:null;R&&(R.inert=!0);let U=()=>{!R||!R.inert||(R.inert=!1,P?.isConnected&&document.activeElement===document.body&&P.focus({preventScroll:!0}))},{canvas:V,renderer:_,pictures:X}=y,C=document.documentElement,T=innerWidth,N=innerHeight,v=x?.lean.canvas.isConnected?x:null,B=!v,S=v?v.lean:B?null:bi(n,l,e,o),W=v?.gather??0,q=v?.haze??0,Ee=xi(e,n,b.sink,W),ue=()=>b.beat>0?On(b.beat):void 0,me=i==="center",ee=me?"center":i==="left"||i==="right"?"horizontal":"vertical",J=i==="right",Me=i==="top",j=z(Math.sqrt(T*N/sl),.6,2.2),fe=T/j,ne=N/j,ge=ti(ee),de=ge;for(let[H,se]of Object.entries({...me&&!B?ul:null,...b.wave}))typeof se=="number"&&Number.isFinite(se)&&(de[H]=se);ge.palette=hl(f,b.palette),ge.cornerRadius=0,ge.hairlineWidth/=Math.sqrt(j),ge.particleSize/=Math.sqrt(j);let Y=ml(Ln(document.body)),L=Y?ei(ge):ge,be=vr(L),pe=ri(L),xe={data:new Float32Array(pe.length*3),count:0},ae=yr(),Le={x:0,y:0,a:0},we=me&&r?.isConnected?r.getBoundingClientRect():null,nt=J?T-n.x:n.x,je=Me?N-n.y:n.y,le;if(me)le=we&&we.width>0?{x:we.left,y:we.top,w:we.width,h:we.height}:{x:nt-29*j,y:je-29*j,w:58*j,h:58*j};else if(ee==="horizontal"){let H=N-48*j;le={x:-20*j,y:(N-H)/2,w:40*j,h:H}}else{let H=T-48*j;le={x:(T-H)/2,y:N-20*j,w:H,h:40*j}}let K={x:le.x/j,y:le.y/j,w:le.w/j,h:le.h/j},Z=Math.min(2,devicePixelRatio||1,Math.sqrt(ll/(T*N))),Pe=Math.max(1,Math.round(T*Z)),Be=Math.max(1,Math.round(N*Z)),bt=H=>H.hasAttribute("data-glass-skip")||H===e,at=(H,se)=>{let te=X[H];te.isConnected||document.body.appendChild(te),(te.width!==Pe||te.height!==Be)&&(te.width=Pe,te.height=Be);let ye=te.getContext("2d");return ye?(ye.setTransform(J?-Z:Z,0,0,Me?-Z:Z,J?Pe:0,Me?Be:0),ye.globalAlpha=1,ye.fillStyle=Ln(document.body),ye.fillRect(0,0,T,N),ka(ye,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:T,bottom:N},skip:bt}),_.setScreen(te,fe,ne,L.blur,se),!0):!1},xt=(H=0,se=0)=>{let te=ae.radius-Nn;if(te<=0)return"none";let ye=[],De=(ie,ke)=>ye.push(`${(ie-H).toFixed(1)}px ${(ke-se).toFixed(1)}px`);for(let[ie,ke]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])De(ie*T,ke*N);let Re=Math.cos(ae.tilt),oe=Math.sin(ae.tilt);for(let ie=0;ie<=56;ie++){let ke=ie/56*Math.PI*2,Mt=((Math.cos(ke)>=0?ae.spine:-ae.spine)+te*Math.cos(ke))/ae.squash,an=te*Math.sin(ke),Bt=(ae.ox+Re*Mt-oe*an)*j,rn=(ae.oy+oe*Mt+Re*an)*j;De(J?T-Bt:Bt,Me?N-rn:rn)}return`polygon(evenodd, ${ye.join(", ")})`},Ze=Nn+L.swell+12,We="waiting",Ot=performance.now(),rt=0,dt=0,$t=0,ot=1,Lt={gather:W,haze:q},He=!1,it=null,st=null,vt=new Set,wt=()=>{for(let H of y.cut??[])H.style.clipPath=""},yt=()=>{let H=!!it&&!ae.hasCleared;it?.skipTransition(),S?.end(),S=null,U(),H&&He&&(He=!1,at(1,"content"))},Pt=H=>{yt(),H instanceof PointerEvent&&H.isPrimary&&H.button===0&&gi(H)},hn=()=>{it=null,st?.cancel(),st=null,wt();for(let H of Tr)removeEventListener(H,Pt,!0);C.removeAttribute("data-sweep"),di(vt),e?.removeAttribute("data-sweep-kept"),We==="run"&&yt()},nn=()=>{$t=performance.now(),ot=Lt.gather,We="run"},ht=H=>H.catch(()=>{}).then(()=>{yt(),He=!1,at(0,"content"),requestAnimationFrame(nn)}),lt=()=>{if(We="turn",!fl(y)){Et(),Promise.resolve().then(h).catch(()=>{});return}S?.still(),at(0,"content"),V.width!==Pe&&(V.width=Pe),V.height!==Be&&(V.height=Be),V.style.width=`${T}px`,V.style.height=`${N}px`,V.style.transform=J||Me?`scale(${J?-1:1}, ${Me?-1:1})`:"",_.clear(),document.body.appendChild(V),Da(vt),C.setAttribute("data-sweep",""),we&&e?.setAttribute("data-sweep-kept","");let H=Promise.resolve(),se=!1,te=document.startViewTransition(async()=>{y.primed||_.prime(ae,L,Er(0,fe,ne,0,L.rimPulse),{data:new Float32Array(3),count:1}),y.primed=!0,H=Promise.resolve().then(h),se=!await Promise.race([H.then(()=>!0,()=>!0),On(ci).then(()=>!1)]),se||(He=at(1,"revealed"),Da(vt))});it=te,te.finished.catch(()=>{}).then(hn),te.ready.then(()=>{if(se){te.skipTransition(),ht(H);return}if(we)try{st=C.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),st.pause()}catch{}for(let ye of Tr)addEventListener(ye,Pt,{capture:!0,passive:!0});nn()},()=>{ht(H)})},Et=()=>{S?.end(),S=null,Ee.end(),it?.skipTransition(),wt(),_.lost||_.clear(),V.remove(),dn=!1,hi(),U()};Promise.all([c,On(B?0:b.gather)]).then(ue).then(()=>{rt=performance.now(),dt=Lt.gather,We="snap"},Et);let Q=we?Math.max(...[we.left,we.right].flatMap(H=>[we.top,we.bottom].map(se=>Math.hypot(H-(we.left+we.width/2),se-(we.top+we.height/2))))):0;return g.drive(()=>{if(!dn)return!1;let H=performance.now(),{gather:se,haze:te}=Lt;if(B&&We==="snap")return lt(),!0;if(B&&We==="waiting")return!0;if(We==="waiting"||We==="snap"){let ye=z((H-Ot)/(b.gather+b.beat));if(se=W+Math.max(0,b.hold-W)*Ft(ye)*ye,te=q,We==="snap"){let De=Math.max(b.strike,dt),Re=De>0?b.snap*(1-dt/De):0,oe=Re>0?z((H-rt)/Re):1;if(se=dt+(De-dt)*mi(oe),te=q+(1-q)*Ft(oe),oe>=1)return Lt={gather:se,haze:te},S?.lean(se,te),Ee.to(se),lt(),!0}}else if(We==="run"){if(_.lost)return Et(),!1;let ye=H-$t,De=z(ye/(be*1e3)),Re=Math.max(0,1-Math.max(0,ye-L.anticipation*1e3)/Math.max(1,b.letGo))**2;if(se=ot*Re,te=Math.min(1,ot)*Re,De>=1)return Et(),!1;if(ai(De,K,fe,ne,L,null,ae),it){if(ae.hasCleared)yt();else if(y.cut){y.cut[0].style.clipPath=xt();let ie=S?.canvas.getBoundingClientRect();y.cut[1].style.clipPath=ie?xt(ie.left,ie.top):""}st&&(st.currentTime=Ft(z((ae.radius*j-Q-24)/(.3*N)))*1e3)}let oe=0;for(let ie of pe)oi(ie,ae,K,L,Le),!(Le.a<=.002)&&(xe.data[oe*3]=Le.x,xe.data[oe*3+1]=Le.y,xe.data[oe*3+2]=Math.floor(ie.size*10)+Math.min(Le.a,.999),oe++);xe.count=oe,_.setSize(fe,ne),_.setBlur(L.blur),_.render(ae,L,Er(De*be,fe,ne,0,L.rimPulse),xe,{floor:0,gain:1,round:!0,same:!He,light:Y,release:He?Ze:0})}return Lt={gather:se,haze:te},S?.lean(se,te),Ee.to(se),!0}),!0}var Ft=n=>n*n*(3-2*n),mi=n=>1-(1-n)**3,pi=n=>{let e=n.replace("#",""),r=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[(r>>16)/255,(r>>8&255)/255,(r&255)/255]},On=n=>new Promise(e=>setTimeout(e,n));function gi(n){let e=o=>{if(l(),o.target!==document.documentElement)return;let c=document.elementFromPoint(n.clientX,n.clientY);!(c instanceof HTMLElement)||c===document.documentElement||(o.stopImmediatePropagation(),c.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),c.click())},r=setTimeout(()=>l(),1500),l=()=>{clearTimeout(r),removeEventListener("click",e,!0)};addEventListener("click",e,!0)}function gl({zone:n,along:e,lag:r,center:l,sideways:o,far:c}){let i=r+n,f=Math.ceil((i+n+1.5*e)/4),x=f*4,g=document.createElement("canvas");g.width=o?f:96,g.height=o?96:f;let y=g.getContext("2d");if(!y)return null;let R=y.createImageData(g.width,g.height);for(let V=0;V<96;V++){let _=z(((V+.5)/96-l)/.5,-1,1),X=i-r*_*_;for(let C=0;C<f;C++){let T=z(((C+.5)*4-X+n)/(2*n)),N=c?f-1-C:C;R.data[(o?V*g.width+N:N*g.width+V)*4+3]=Math.round(255*T*T*(3-2*T))}}y.putImageData(R,0,0);let P=g.toDataURL("image/png"),U=new Image;return U.src=P,U.decode?.().catch(()=>{}),{url:P,length:x,crest:i,read:U}}var dn=!1,bl=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,bi=(n,e,r,l)=>jo(n,{span:e??Math.min(innerWidth,innerHeight),keep:r,soft:xl(r),above:l,skip:r&&(o=>o===r)}),xl=n=>{if(!n?.hasAttribute("data-sweep-keep"))return 0;let e=getComputedStyle(n);return Math.max(0,Math.min(parseFloat(e.paddingTop),parseFloat(e.paddingRight),parseFloat(e.paddingBottom),parseFloat(e.paddingLeft))||0)};function xi(n,e,r,l){let o=r>0&&n instanceof HTMLElement?n:null;if(!o)return{to:b=>{},end:()=>{}};let c=o.getBoundingClientRect(),h={origin:o.style.transformOrigin,transform:o.style.transform};return o.style.transformOrigin=`${e.x-c.left}px ${e.y-c.top}px`,{to:b=>{o.style.transform=`scale(${(1/(1+r*qe.pull*Math.max(0,b-l))).toFixed(4)})`},end:()=>{o.style.transformOrigin=h.origin,o.style.transform=h.transform}}}var Rr=null;function vi({at:n,keep:e,under:r=e,span:l,above:o,tune:c,work:h,change:b,...i}){let f={...ui,...c},x=i.from??f.from,g=i.colors!==void 0?i.colors:f.colors,y=Rr;Rr=null;let R=bl()&&!dn?ta():null,P=R&&f.look==="wave"?cl():null;if(R&&P)return pl({point:n,keep:e,under:r,span:l,above:o,work:h,change:b,S:f,from:x,colors:g?.length?g:null,taken:y,engine:R,w:P});R&&!y&&Ko();let U=R&&ol();if(!R||!U)return y?.lean.end(),!1;dn=!0;let V=e instanceof HTMLElement?e:null,_=V?.contains(document.activeElement)?document.activeElement:null;V&&(V.inert=!0);let{canvas:X,gl:C,at:T}=U,N=document.documentElement,v=innerWidth,B=innerHeight,S=Math.min(2,devicePixelRatio||1),W=y?.lean.canvas.isConnected?y:null,q=W?W.lean:bi(n,l,e,o),Ee=W?.gather??0,ue=W?.haze??0,me=xi(e,n,f.sink,Ee),ee=()=>f.beat>0?On(f.beat):void 0,J=g?.length?g:null,Me=x==="center",j=x==="left"||x==="right",fe=x==="bottom"||x==="right",ne=f.wake>0&&!!J,ge=Math.max(.2,f.linger),de=ne?ge:Math.max(.2,Math.sqrt(4.6/f.tight)),Y=Math.hypot(Math.max(n.x,v-n.x),Math.max(n.y,B-n.y))/B,L=Me?{start:0,end:Y+de}:{start:-.2,end:1+de+f.curve},be=z(j?n.y/B:n.x/v),pe=(Q,H)=>{let se=fe?1-H:H;return j?[se*v,Q*B]:[Q*v,se*B]},xe=(Q,H=0,se=0)=>{let te=L.start+(L.end-L.start)*Q,ye=[],De=(Re,oe)=>ye.push(`${(Re-H).toFixed(1)}px ${(oe-se).toFixed(1)}px`);if(Me){let Re=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[oe,ie]of Re)De(oe*v,ie*B);for(let oe=0;oe<=48;oe++){let ie=oe/48*Math.PI*2;De(n.x+Math.cos(ie)*te*B,n.y+Math.sin(ie)*te*B)}return`polygon(evenodd, ${ye.join(", ")})`}for(let Re=0;Re<=32;Re++){let oe=-.02+1.04*Re/32,ie=z((oe-be)/.5,-1,1);De(...pe(oe,te-f.curve*ie*ie))}return De(...pe(1.02,te+3)),De(...pe(-.02,te+3)),`polygon(${ye.join(", ")})`},ae=j?v:B,Le=Me?0:Math.max(0,f.soft)*.5*ae/Math.sqrt(f.tight),we=Le>0?gl({zone:Le,along:ae,lag:f.curve*ae,center:be,sideways:j,far:fe}):null,nt=((Me?Y:1+f.curve+Le/ae)-L.start)/(L.end-L.start),je=Math.round(v*S),le=Math.round(B*S);X.width!==je&&(X.width=je),X.height!==le&&(X.height=le),X.style.width=`${v}px`,X.style.height=`${B}px`,C.viewport(0,0,X.width,X.height),C.uniform2f(T.uRes,X.width,X.height),C.uniform1f(T.uTight,f.tight),C.uniform2f(T.uTravel,L.start,L.end),C.uniform1f(T.uHue,U.hue),C.uniform1f(T.uBrightness,N.getAttribute("data-theme")==="dark"?f.dim:f.brightness),C.uniform1f(T.uSwell,f.swell),C.uniform1f(T.uCurve,f.curve),C.uniform1f(T.uCenter,be),C.uniform1f(T.uFrom,tl.indexOf(x)),C.uniform2f(T.uOrigin,n.x*S,n.y*S),C.uniform1f(T.uEdge,f.edge*S),C.uniform1f(T.uTones,f.tones),C.uniform1f(T.uWake,f.wake*S),C.uniform1f(T.uLine,Math.max(.5,f.line)*S),C.uniform1f(T.uDots,f.dots),C.uniform1f(T.uDpr,S),C.uniform1f(T.uLinger,ge);let K=Me&&r?r.getBoundingClientRect():null,Z=()=>{let Q=r?.isConnected?r.getBoundingClientRect():null;if(!r||!Q||Q.width<=0)return;let H=Math.min(Q.width/2,Q.height/2,parseFloat(getComputedStyle(r).borderTopLeftRadius)||0);C.uniform4f(T.uUnder,(Q.left+Q.width/2)*S,(Q.top+Q.height/2)*S,Q.width/2*S,Q.height/2*S),C.uniform1f(T.uUnderR,H*S)};C.uniform4f(T.uUnder,0,0,0,0),K&&Z();let Pe=K?Math.max(Math.hypot(K.left-n.x,K.top-n.y),Math.hypot(K.right-n.x,K.top-n.y),Math.hypot(K.left-n.x,K.bottom-n.y),Math.hypot(K.right-n.x,K.bottom-n.y)):0,Be=[(Pe+24)/(L.end*B),(Pe+24)/(L.end*B)+.3/L.end].map(Q=>z(Q,0,.98)),bt=Q=>1-Ft(z((Q-Be[0])/Math.max(.001,Be[1]-Be[0])));if(C.uniform1f(T.uStops,J?1:0),J)for(let Q=0;Q<4;Q++)C.uniform3f(T[`uC${Q}`],...pi(J[Q%J.length]));let{a:at,b:xt,c:Ze,d:We}=f.palette;C.uniform3f(T.uPalA,at[0],at[1],at[2]),C.uniform3f(T.uPalB,xt[0],xt[1],xt[2]),C.uniform3f(T.uPalC,Ze[0],Ze[1],Ze[2]),C.uniform3f(T.uPalD,We[0],We[1],We[2]),C.clearColor(0,0,0,0),C.clear(C.COLOR_BUFFER_BIT),document.body.appendChild(X);let Ot=f.hold>=f.strike,rt="waiting",dt=performance.now(),$t=0,ot=0,Lt=0,He=1,it=1,st={gather:Ee,haze:ue,progress:0,strength:0},vt=null,wt=[],yt=new Set,Pt=()=>{vt?.skipTransition(),q?.end(),q=null},hn=Q=>{Pt(),Q instanceof PointerEvent&&Q.isPrimary&&Q.button===0&&gi(Q)},nn=()=>{vt=null;for(let Q of wt)Q.cancel();wt=[];for(let Q of Tr)removeEventListener(Q,hn,!0);N.removeAttribute("data-sweep"),di(yt),e?.removeAttribute("data-sweep-kept"),rt==="run"&&Pt()},ht=()=>{Lt=performance.now(),He=st.strength,it=st.gather,rt="run"},lt=()=>{rt="turn",q?.still(),Da(yt),N.setAttribute("data-sweep",""),K&&e?.setAttribute("data-sweep-kept","");let Q=Promise.resolve(),H=!1,se=document.startViewTransition(async()=>{Q=Promise.resolve().then(b),H=!await Promise.race([Q.then(()=>!0,()=>!0),On(ci).then(()=>!1)]),H||Da(yt),N.setAttribute("data-sweep-live","")});vt=se,se.finished.catch(()=>{}).then(()=>{N.removeAttribute("data-sweep-live"),nn()}),se.ready.then(()=>{if(H){se.skipTransition(),Q.catch(()=>{}).then(()=>{Pt(),requestAnimationFrame(ht)});return}let te=(oe,ie=0,ke=0)=>{try{let Mt=N.animate({clipPath:[xe(0,ie,ke),xe(1,ie,ke)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:oe});Mt.pause(),wt.push(Mt)}catch{}},ye=(oe,ie=0,ke=0)=>{if(!we)return!1;try{let Mt=Ua=>{let In=(L.start+(L.end-L.start)*Ua)*ae-we.crest,mn=fe?ae-In-we.length:In;return j?`${(mn-ie).toFixed(1)}px ${-ke}px`:`${-ie}px ${(mn-ke).toFixed(1)}px`},an=j?`${we.length}px ${B}px`:`${v}px ${we.length}px`,Bt=`url("${we.url}")`,rn=N.animate({maskImage:[Bt,Bt],maskSize:[an,an],maskRepeat:["no-repeat","no-repeat"],maskPosition:[Mt(0),Mt(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:oe});return rn.pause(),wt.push(rn),!0}catch{return!1}};((oe,ie=0,ke=0)=>{ye(oe,ie,ke)||te(oe,ie,ke)})("::view-transition");let Re=q?.canvas.getBoundingClientRect();if(K)try{let oe=N.animate({opacity:[1,1,0,0],offset:[0,Be[0],Be[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});oe.pause(),wt.push(oe)}catch{}ht()},()=>Q.catch(()=>{}).then(()=>{Pt(),ht()}))},Et=()=>{q?.end(),q=null,me.end(),vt?.skipTransition(),X.remove(),dn=!1,hi(),V&&(V.inert=!1,_?.isConnected&&document.activeElement===document.body&&_.focus({preventScroll:!0}))};return Promise.all([h,On(f.gather)]).then(ee).then(()=>{$t=performance.now(),ot=st.gather,rt="snap"},Et),R.drive(()=>{if(!dn)return!1;let Q=performance.now(),{gather:H,haze:se,progress:te,strength:ye}=st,De={along:0,ring:0};if(rt==="waiting"||rt==="snap"){let Re=z((Q-dt)/(f.gather+f.beat));if(H=Ee+Math.max(0,f.hold-Ee)*Ft(Re)*Re,se=Ot?Math.max(ue,Math.min(1,H)):ue,ye=(Ot?1:.55)*Ft(Re),te=f.peek*Ft(Re),rt==="snap"){let oe=Math.max(f.strike,ot),ie=oe>0?f.snap*(1-ot/oe):0,ke=ie>0?z((Q-$t)/ie):1;H=ot+(oe-ot)*mi(ke),se=ue+(1-ue)*Ft(ke),ye=Math.max(ye,Ft(ke)),ke>=1&&lt()}}else if(rt==="run"){let Re=Q-Lt,oe=z(Re/f.run),ie=Math.max(0,1-Re/f.release)**2;H=it*ie,se=Math.min(1,it)*ie;let ke=f.rippleRun>0?z(Re/f.rippleRun):1;De={along:qe.peek+(1-qe.peek)*(1-(1-ke)**2.4),ring:f.ripple*(1-ke)**1.2*Ft(z(Re/f.ramp))},te=f.peek+(1-f.peek)*(1-(1-oe)**2.4),ye=(ne?1-Ft(z((oe-.7)/.3)):(1-oe)**1.2)*(He+(1-He)*Ft(z(Re/f.ramp)));for(let Mt of wt)Mt.currentTime=z(te)*1e3;if(vt&&te>=nt&&Pt(),oe>=1||f.alpha===0&&!vt&&te>=nt)return Et(),!1}return st={gather:H,haze:se,progress:te,strength:ye},q?.lean(H,se),me.to(H),q?.ripple(De.along,De.ring),C.uniform1f(T.uTime,(Q-U.born)/1e3),C.uniform1f(T.uProgress,te),C.uniform1f(T.uAlpha,z(ye*f.alpha,0,1.5)),C.uniform1f(T.uUnderA,rt==="run"?bt(te):1),C.uniform1f(T.uDusk,z(f.dusk)*z(H)),K&&Z(),C.clear(C.COLOR_BUFFER_BIT),C.drawArrays(C.TRIANGLE_STRIP,0,4),!0}),!0}var vl=n=>n.closest("[data-glass-value]")??n;function wi(n,e=ui.from){let r=vl(n),l=r.getBoundingClientRect(),o=e==="center"&&r.matches('[data-glass-value], [role="slider"]'),c={x:o?l.right-l.height/2:l.left+l.width/2,y:l.top+l.height/2},h=0;for(let g of document.querySelectorAll("[data-sweep-above]"))h=Math.max(h,g.getBoundingClientRect().bottom);let b=h<c.y?h:0,i=e==="top"?{x:c.x,y:b}:e==="bottom"?{x:c.x,y:innerHeight}:e==="left"?{x:0,y:c.y}:e==="right"?{x:innerWidth,y:c.y}:c,f=e==="center"&&h<c.y?(c.y-h)/qe.reach:1/0,x=o&&r.querySelector('[data-glass-slide="disc"]')||r;return{at:i,keep:r.closest("[data-sweep-keep]")??r,under:x,span:Math.min(innerWidth,innerHeight,f),above:b,from:e}}qe.split=0;var wl={look:"band",gather:360,hold:1,strike:1,snap:320,release:220,run:2700,tight:28,curve:.12,alpha:0,swell:0,tones:0,soft:1.2,dusk:0},yl=new Set([" ","ArrowUp","ArrowDown","PageUp","PageDown","Home","End"]);function El(){let n=document.documentElement,e=h=>{(h.type!=="keydown"||yl.has(h.key))&&h.preventDefault()},r=["wheel","touchmove","keydown"],l=()=>{o.disconnect(),clearTimeout(c);for(let h of r)removeEventListener(h,e,!0)},o=new MutationObserver(l),c=setTimeout(l,3e3);o.observe(n,{attributeFilter:["data-sweep"]});for(let h of r)addEventListener(h,e,{capture:!0,passive:!1})}function Ml(n,e,r){let{at:l,keep:o,above:c}=wi(n,"center"),h=vi({at:l,keep:o,above:c,from:"top",colors:null,tune:wl,work:e,change:r});return h&&El(),h}var ql=(n,e,r)=>Ml(n,Promise.resolve(),r);export{ql as sweep,Ml as warp};
