// Mafia Switcheroo — shader.frag
// Fragment shader for p5.js. The glass, the blur, the rain — all in GLSL.

precision mediump float;

#ifdef GL_FRAGMENT_PRECISION_HIGH
#define HI_P highp
#else
#define HI_P mediump
#endif

uniform vec2 u_resolution;
uniform float u_time;
uniform vec3 u_accent;   // #e94560 — the switcheroo red
uniform vec3 u_primary;  // #1a1a2e — the deep glass
uniform float u_blur;    // guaassian blur radius
uniform bool u_hi_prec;

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;

  // Vertical rain streaks — stay mediump (fract / smoothstep)
  float rain = fract(st.y * 20.0 - u_time * 2.0);
  rain = smoothstep(0.98, 1.0, rain) * 0.3;

  // Soft blur glow around center
  float glow;
  if (u_hi_prec) {
    // Promote UV, center, distance, blur denominator, exponent, and exp() to HI_P
    HI_P vec2 st_hi = vec2(gl_FragCoord.xy / u_resolution.xy);
    HI_P vec2 center_hi = vec2(0.5, 0.5);
    HI_P float d_hi = distance(st_hi, center_hi);
    HI_P float blur_hi = float(u_blur);
    HI_P float tenth_hi = 0.1;
    HI_P float denom_hi = blur_hi * tenth_hi;
    HI_P float exponent_hi = -(d_hi * d_hi) / denom_hi;
    HI_P float glow_hi = exp(exponent_hi);
    glow = float(glow_hi);
  } else {
    float d = distance(st, vec2(0.5));
    glow = exp(-d * d / (u_blur * 0.1));
  }

  // Mix the accent red into the primary dark
  vec3 color = mix(u_primary, u_accent, glow * 0.6);
  color += rain * u_accent;

  gl_FragColor = vec4(color, 1.0);
}
