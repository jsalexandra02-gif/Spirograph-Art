
//VARIABLES
let rotateBy = 0;
let colors = ['#BDB96A', '#C1BFFF', '#CF6DFC', '#D4EBFD', '#F9F37B'];

//CANVAS
function setup() {
  createCanvas(900, 900);
  background('#545333');
  angleMode(DEGREES);

//USER INSTRUCTIONS
  window.alert("Click your space bar to freeze the Spirograph! Click again to start again. Refresh the page to start a new design");
}

// OUTLINED HEXAGON 
function drawHexagonOutline(r) {
  beginShape();
  for (let a = 0; a < 360; a += 60) {
    vertex(cos(a) * r, sin(a) * r);
  }
  endShape(CLOSE);
}

//DRAWING FUNCTION 
function draw() {
  translate(width / 2, height / 2);
  rotate(rotateBy);
  let radius = map(sin(rotateBy * 0.35), -1, 1, 80, 310);

//SMOOTH COLOR BLEND
  let cyclePos = (rotateBy % 360) / 360; 
  let idx = Math.floor(rotateBy / 360) % colors.length;
  let nextIdx = (idx + 1) % colors.length;

  let c1 = color(colors[idx]);
  let c2 = color(colors[nextIdx]);
  let blended = lerpColor(c1, c2, cyclePos);

  noFill();
  stroke(blended);
  strokeWeight(.4);
  drawHexagonOutline(radius * 2);
  rotateBy += 2;
}

//STOP DRAWING ON CLICK
function keyPressed() {
  if (key === ' ') {
    if (isLooping()) noLoop();
    else loop();
  }
}