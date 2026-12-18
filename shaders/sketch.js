// Mafia Switcheroo — sketch.js
// p5.js setup. Loads the symmetry shader, feeds it the glass.

let symmetryShader;

function preload() {
  symmetryShader = loadShader('shaders/symmetry.vert', 'shaders/symmetry.frag');
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  noStroke();
}

function draw() {
  symmetryShader.setUniform('u_resolution', [width, height]);
  symmetryShader.setUniform('u_time', millis() / 1000.0);
  symmetryShader.setUniform('u_accent', [0.914, 0.271, 0.376]); // #e94560
  symmetryShader.setUniform('u_primary', [0.102, 0.102, 0.18]); // #1a1a2e
  symmetryShader.setUniform('u_background', [0.059, 0.059, 0.102]); // #0f0f1a

  shader(symmetryShader);
  rect(0, 0, width, height);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
