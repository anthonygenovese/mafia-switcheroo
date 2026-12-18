// Mafia Switcheroo — shader.frag
// Fragment shader for p5.js. The glass, the blur, the rain — all in GLSL.

precision mediump float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec3 u_accent;   // #e94560 — the switcheroo red
uniform vec3 u_primary;  // #1a1a2e — the deep glass
uniform float u_blur;    // guaassian blur radius

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;

  // Vertical rain streaks
  float rain = fract(st.y * 20.0 - u_time * 2.0);
  rain = smoothstep(0.98, 1.0, rain) * 0.3;

  // Soft blur glow around center
  float d = distance(st, vec2(0.5));
  float glow = exp(-d * d / (u_blur * 0.1));

  // Mix the accent red into the primary dark
  vec3 color = mix(u_primary, u_accent, glow * 0.6);
  color += rain * u_accent;

  gl_FragColor = vec4(color, 1.0);
}
