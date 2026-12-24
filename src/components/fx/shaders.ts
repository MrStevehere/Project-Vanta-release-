/**
 * Aurora shader — domain-warped fractal noise folded into soft ribbons.
 *
 * Three accent colours (uniforms) are blended along the warped field; the
 * cursor adds a gentle light bloom. Cheap enough for integrated GPUs at half
 * resolution: 4 octaves of value noise, no loops over lights, no textures.
 */

export const AURORA_VERTEX = /* glsl */ `#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

export const AURORA_FRAGMENT = /* glsl */ `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uMouseEnergy;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform vec3 uBase;
uniform float uIntensity;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    v += amp * noise(p);
    p *= 2.05;
    amp *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = vec2(uv.x * aspect, uv.y);

  float t = uTime * 0.08;

  // Soft plasma field
  vec2 q = p * 2.2;
  float n1 = fbm(q + vec2(t * 0.6, -t * 0.4));
  float n2 = fbm(q * 1.4 + vec2(-t * 0.35, t * 0.55) + n1 * 1.5);
  float n3 = fbm(q * 0.9 - vec2(t * 0.25, t * 0.2) + n2 * 1.2);

  float field = smoothstep(0.2, 0.95, n2 * 0.65 + n3 * 0.45);

  // Colour blend across the field
  vec3 col = mix(uColorA, uColorB, smoothstep(0.15, 0.85, n1));
  col = mix(col, uColorC, smoothstep(0.35, 1.0, n3) * 0.85);

  // Soft vertical presence
  float vertical = smoothstep(-0.1, 0.9, uv.y) * 0.9 + 0.1;
  vec3 plasma = col * field * vertical * uIntensity * 0.95;

  // Mouse: warmer / more orange bloom
  vec2 m = vec2(uMouse.x * aspect, uMouse.y);
  float d = distance(vec2(uv.x * aspect, uv.y), m);
  float bloom = exp(-d * d * 7.5) * 0.32 * uMouseEnergy;
  // Bias toward orange: stronger weight on warm colour C mixed with A
  vec3 mouseCol = mix(uColorA, uColorC, 0.72);
  plasma += mouseCol * bloom;

  // Vignette + base
  float vig = smoothstep(1.4, 0.3, length((uv - 0.5) * vec2(aspect * 0.9, 1.1)));
  vec3 color = uBase + plasma * vig;

  color = color / (1.0 + color * 0.55);
  color += (hash(gl_FragCoord.xy + uTime) - 0.5) / 255.0;
  outColor = vec4(color, 1.0);
}
`;
