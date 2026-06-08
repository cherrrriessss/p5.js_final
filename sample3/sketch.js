let eyeOpen = 1;
let blinkTimer = 0;
let mouthState = 0;
let cheekGlow = 100;
let headTiltX = 0;
let headTiltY = 0;
let bgR = 245, bgG = 240, bgB = 255;
let sparkle = 0;
let hairSway = 0;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(bgR, bgG, bgB);
  
  // 마우스 따라 얼굴 기울기
  let targetX = (mouseX - 300) * 0.03;
  let targetY = (mouseY - 200) * 0.02;
  headTiltX += (targetX - headTiltX) * 0.1;
  headTiltY += (targetY - headTiltY) * 0.1;
  
  // 눈 깜빡임
  blinkTimer++;
  if (blinkTimer > 60 && blinkTimer < 70) {
    eyeOpen = 0.1;
  } else { eyeOpen = 1; }
  if (blinkTimer > 70) blinkTimer = 0;
  
  // 머리카락 흔들림
  hairSway = sin(frameCount * 0.1) * 3;
  if (sparkle > 0) sparkle -= 2;
  push();
  translate(headTiltX, headTiltY);
  noStroke();
  
  // 뒷머리
  fill(20, 20, 20);
  ellipse(300, 220, 260, 260);
  quad(360 + hairSway, 260, 420 + hairSway, 240, 410 + hairSway, 385, 340, 350); 
  quad(240 - hairSway, 260, 180 - hairSway, 240, 190 - hairSway, 385, 260, 350); 
  
  // 옷
  fill(200, 230, 255);
  triangle(300, 300, 170, 360, 430, 360); 
  rect(170, 360, 260, 110); 
  fill(170, 210, 240);
  triangle(300, 305, 260, 340, 340, 340);
  fill(255);
  ellipse(280, 380, 8, 8);
  ellipse(320, 380, 8, 8);
  ellipse(300, 410, 8, 8);
  
  // 귀
  fill(225, 200, 185);
  ellipse(390, 220, 30, 40);
  ellipse(210, 220, 30, 40);
  fill(200, 170, 160);
  ellipse(390, 225, 15, 20);
  ellipse(210, 225, 15, 20);
  
  // 목
  fill(225, 200, 185);
  rect(270, 270, 60, 50);
  arc(300, 320, 60, 30, 0, PI);
  fill(200, 175, 165, 120);
  rect(270, 270, 60, 15);
  
  // 얼굴
  fill(250, 230, 220);
  ellipse(300, 220, 180, 200);
  
  // 귀걸이
  fill(255, 245, 200);
  circle(390, 230, 8);
  circle(210, 230, 8);
  fill(255);
  circle(389, 229, 3);
  circle(209, 229, 3);
  
  // 눈썹
  noFill();
  stroke(150, 135, 135);
  strokeWeight(5);
  strokeCap(ROUND);
  arc(260, 195, 40, 15, radians(200), radians(340));
  arc(340, 195, 40, 15, radians(200), radians(340));
  noStroke(); 
  
  // 앞머리
  fill(20, 20, 20);
  arc(260, 180, 140, 160, radians(140), radians(330)); 
  arc(340, 180, 140, 160, radians(210), radians(30)); 
  fill(40, 35, 45); 
  
  // 볼터치
  fill(250, 170, 180, cheekGlow);
  ellipse(350, 250, 45, 28); 
  ellipse(250, 250, 45, 28); 
  if (cheekGlow > 100) cheekGlow -= 1;
  
  // 눈 - 시선 따라감
  let gazeX = constrain((mouseX - 300) * 0.02, -4, 4);
  let gazeY = constrain((mouseY - 220) * 0.02, -3, 3);
  fill(255);
  ellipse(260, 220, 45, 30 * eyeOpen); 
  ellipse(340, 220, 45, 30 * eyeOpen); 
  
  if (eyeOpen > 0.3) {
    fill(120, 90, 70);
    ellipse(260 + gazeX, 220 + gazeY, 22, 28); 
    ellipse(340 + gazeX, 220 + gazeY, 22, 28); 
    fill(80, 50, 30);
    ellipse(260 + gazeX, 220 + gazeY, 10, 14); 
    ellipse(340 + gazeX, 220 + gazeY, 10, 14); 
    fill(255);
    circle(256 + gazeX, 215 + gazeY, 5); 
    circle(336 + gazeX, 215 + gazeY, 5); 
    fill(255, 255, 255, 180);
    circle(263 + gazeX, 224 + gazeY, 2);
    circle(343 + gazeX, 224 + gazeY, 2);
  }
  
  // 쌍꺼풀, 속눈썹
  stroke(110, 70, 50);
  noFill();
  strokeWeight(1.5);
  arc(260, 210, 45, 15, radians(190), radians(350)); 
  arc(340, 210, 45, 15, radians(190), radians(350)); 
  strokeWeight(3);
  stroke(30, 25, 30);
  arc(260, 215, 45, 20 * eyeOpen, radians(185), radians(350)); 
  arc(340, 215, 45, 20 * eyeOpen, radians(185), radians(350)); 
  strokeWeight(1.5);
  line(240, 210, 236, 204);
  line(250, 207, 248, 200);
  line(270, 207, 272, 200);
  line(280, 210, 284, 204);
  line(320, 210, 316, 204);
  line(330, 207, 328, 200);
  line(350, 207, 352, 200);
  line(360, 210, 364, 204);
  
  // 코
  stroke(220, 180, 180);
  strokeWeight(2);
  noFill();
  arc(300, 245, 10, 10, radians(200), radians(360)); 
  
  // 입 (상태별)
  stroke(220, 100, 110);
  strokeWeight(2.5);
  if (mouthState == 0) {
    noFill();
    arc(300, 280, 40, 20, 0, PI);
  } else if (mouthState == 1) {
    fill(230, 140, 140);
    arc(300, 278, 50, 30, 0, PI);
    fill(255);
    noStroke();
    rect(285, 278, 30, 5, 2);
  } else if (mouthState == 2) {
    fill(180, 80, 90);
    noStroke();
    ellipse(300, 285, 18, 22);
  }
  pop();
  
  // 반짝임 효과 (클릭할 때!)
  if (sparkle > 0) {
    noStroke();
    fill(255, 220, 100, sparkle * 2);
    ellipse(180, 180, 10, 10);
    ellipse(420, 180, 10, 10);
    ellipse(150, 280, 8, 8);
    ellipse(450, 280, 8, 8);
    ellipse(200, 130, 6, 6);
    ellipse(400, 130, 6, 6);
  }
}

function mousePressed() {
  cheekGlow = 220;
  sparkle = 50;
}

function keyPressed() {
  if (key === ' ') {
    if (mouthState === 1) { mouthState = 0;} else { mouthState = 1; }}
  if (key === 'o') {
    if (mouthState === 2) { mouthState = 0;} else {  mouthState = 2; }}
  if (key === 'b') {
    bgR = random(220, 255);
    bgG = random(220, 255);
    bgB = random(220, 255); }
  if (key === 's') { saveGif('Assignment3.gif', 10, { units: 'seconds', delay: 0, silent: true }); }}