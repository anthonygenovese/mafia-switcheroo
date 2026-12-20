// Mafia Switcheroo — shader.vert
// p5.js vertex shader. Pass-through.
// Vertex varyings default to highp in GLSL ES 1.00; shader.frag uses gl_FragCoord.

attribute vec3 aPosition;
attribute vec2 aTexCoord;

varying vec2 vTexCoord;

void main() {
  vTexCoord = aTexCoord;
  gl_Position = vec4(aPosition, 1.0);
}
