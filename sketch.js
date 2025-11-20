
let tiles = [];
let cols, rows;
let size = 50;
let speed = 0.05;
let shapeType = 'triangles';
let isDragging = false;
let startMouseX = 0;

function setup() {
  createCanvas(600, 600);
  createGrid();
}

function createGrid() {
  cols = width / size;
  rows = height / size;
  
  tiles = [];
  
  //grid
  for (let i = 0; i < cols; i++) {
    tiles[i] = [];
    for (let j = 0; j < rows; j++) {
      tiles[i][j] = new Tile(
        i, 
        j, 
        size, 
        floor(random(4)), 
        color(random(255), random(255), random(255))
      );
    }
  }
}

function draw() {
  background(0);
  
  //text
  push();
  fill(0);
  stroke(255);
  strokeWeight(4);
  textSize(18);
  textAlign(LEFT);
  text('press T and click the screen for surprises :)', 10, 25);
  pop();
  
  //for speed
  let Time = frameCount * speed;
  
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      tiles[i][j].update(Time);
      tiles[i][j].display();
    }
  }
}

function mousePressed() {
  
  //change grid size
  size = floor(random(10, 100));
  createGrid();
}

function keyPressed() {
  
  //switch between triangle and circle shapes
  if (key === 't' || key === 'T') {
    if (shapeType === 'triangles') {
      shapeType = 'circles';
    } else {
      shapeType = 'triangles';
    }
  }
}