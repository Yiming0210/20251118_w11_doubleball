let angle, aSpeed, r, g, b, d;
let waveBall1, waveBall2;
let posX, posY;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  
  angleMode(DEGREES);
  angle = 0;
  aSpeed = 5;
  
  posX = random(width);
  posY = random(height);
  
  /// CREATE OUR OBJECTS -- NEED TO BE THE NAME OF THE CLASS
  
  waveBall1 = new doubleBall(posX, posY);
  waveBall2 = new doubleBall(width/2, height/2);
}

function draw() {
  background(90, 105, 157, 10);
  
  /// First object - doubleball
  
  //Sine function mapping
  d = sinMap(30, 40);
  r = sinMap(20, 255);
  g = sinMap(100, 150);
  b = sinMap(50, 50);
  
  waveBall1.display(r, g, b, d);
  waveBall1.update(4);
  waveBall1.keepInCanvas();
  
  //second object - doubleball
  
  //Sine function mapping
  d = sinMap(10, 80);
  r = sinMap(200, 255);
  g = sinMap(20, 150);
  b = sinMap(100, 150);
  
  waveBall2.display(r, g, b, d);
  waveBall2.update(3);
  waveBall2.keepInCanvas();
  
  angle += aSpeed;
}

function sinMap(min, max) {
  return map(sin(angle), -1, 1, min, max);
}