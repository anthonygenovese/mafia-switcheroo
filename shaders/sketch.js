// Mafia Switcheroo — sketch.js
// p5.js setup. Loads the rain/glow shader, feeds it the glass.

let rainShader;
let uHiPrec = false; // default: mediump glow path

function preload() {
  rainShader = loadShader('shaders/shader.vert', 'shaders/shader.frag');
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  noStroke();
}

function draw() {
  rainShader.setUniform('u_resolution', [width, height]);
  rainShader.setUniform('u_time', millis() / 1000.0);
  rainShader.setUniform('u_accent', [0.914, 0.271, 0.376]); // #e94560
  rainShader.setUniform('u_primary', [0.102, 0.102, 0.18]); // #1a1a2e
  rainShader.setUniform('u_blur', 12.0); // guaassian blur radius
  rainShader.setUniform('u_hi_prec', uHiPrec);

  shader(rainShader);
  rect(0, 0, width, height);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
