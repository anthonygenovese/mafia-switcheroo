// Mafia Switcheroo — symmetry.frag
// p5.js fragment shader. Radial symmetry, the glass looking back.

precision mediump float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec3 u_accent; // #e94560
uniform vec3 u_primary; // #1a1a2e
uniform vec3 u_background; // #0f0f1a

vec2 toCenter(vec2 uv) {
  uv -= 0.5;
  return uv;
}

float radialSymmetry(vec2 uv, float segments) {
  float angle = atan(uv.y, uv.x);
  angle = mod(angle, 6.28318530718 / segments);
  angle = abs(angle - 3.14159265359 / segments);
  return angle;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  vec2 centered = toCenter(uv);

  // eight-fold symmetry — the switcheroo mirrored
  float sym = radialSymmetry(centered, 8.0);
  float radius = length(centered);

  // pulsing core
  float pulse = sin(u_time * 2.0) * 0.5 + 0.5;
  float core = smoothstep(0.4, 0.0, radius - pulse * 0.15);

  // rings of the blur layers
  float ring1 = smoothstep(0.05, 0.0, abs(radius - 0.25));
  float ring2 = smoothstep(0.05, 0.0, abs(radius - 0.4));
  float ring3 = smoothstep(0.05, 0.0, abs(radius - 0.55));
  float ring4 = smoothstep(0.05, 0.0, abs(radius - 0.7));

  // the switcheroo mark at center
  vec3 color = u_background;
  color += core * u_accent;
  color += ring1 * u_primary * 1.5;
  color += ring2 * mix(u_accent, u_primary, 0.5);
  color += ring3 * u_primary;
  color += ring4 * u_accent * 0.3;

  // symmetry streaks
  float streaks = smoothstep(0.02, 0.0, sym) * (1.0 - radius);
  color += streaks * u_accent * 0.4;

  // vignette
  float vig = 1.0 - smoothstep(0.3, 0.9, radius);
  color *= vig;

  gl_FragColor = vec4(color, 1.0);
}
