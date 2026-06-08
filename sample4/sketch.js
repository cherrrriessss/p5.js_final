let t = 0;

function setup() {
  createCanvas(600, 400);
  colorMode(HSB, 360, 100, 100, 100);
  //saveGif('animation', 3);
}

function draw() {
  t = frameCount * 0.03;
  
  background(200, 20, 96);

  //분홍색 원
  let pulse = sin(t) * 20; // 크기 변화
  let hue1 = (330 + sin(t * 0.5) * 20) % 360; // 색상 변화
  fill(hue1, 40, 100, 47);
  stroke(hue1, 30, 100, 59);
  strokeWeight(10);
  ellipse(100, 80, 470 + pulse, 470 + pulse);
  ellipse(100, 80, 380 + pulse * 0.8, 380 + pulse * 0.8);
  ellipse(100, 80, 250 + pulse * 0.6, 250 + pulse * 0.6);
  ellipse(100, 80, 120 + pulse * 0.4, 120 + pulse * 0.4);
  noStroke();

  //가운데 곰돌이
  let bigY = sin(t) * 8;
  fill(25, 44, 71);
  ellipse(300, 200 + bigY, 180, 160);
  ellipse(240, 140 + bigY, 70, 70);
  ellipse(360, 140 + bigY, 70, 70);
  fill(30, 37, 78);
  ellipse(300, 220 + bigY, 20, 15); // 코

  //맨 왼쪽 곰돌이
  let smlY = sin(t + PI) * 6;
  fill(28, 30, 78);
  ellipse(150, 230 + smlY, 130, 120);
  ellipse(110, 190 + smlY, 50, 50);
  ellipse(190, 190 + smlY, 50, 50);
  fill(30, 24, 86);
  ellipse(150, 240 + smlY, 15, 11.5);

  //맨 오른쪽 곰돌이
  let sml2Y = sin(t + HALF_PI) * 5;
  fill(30, 22, 86);
  ellipse(470, 240 + sml2Y, 100, 90);
  ellipse(440, 210 + sml2Y, 40, 40);
  ellipse(500, 210 + sml2Y, 40, 40);
  fill(30, 18, 94);
  ellipse(470, 250 + sml2Y, 12, 9);

  //파란색 원
  let pulse2 = cos(t) * 15;
  let hue2 = (210 + cos(t * 0.7) * 25) % 360;
  fill(hue2, 30, 100, 47);
  stroke(hue2, 25, 100, 59);
  strokeWeight(10);
  ellipse(550, 350, 220 + pulse2, 220 + pulse2);
  ellipse(550, 350, 100 + pulse2 * 0.5, 100 + pulse2 * 0.5);

  //초록색 잔디
  let greenHue = 110 + sin(t * 0.4) * 15;
  fill(greenHue, 40, 100, 47);
  noStroke();
  rect(0, 290, 600, 120);

  //노란색 삼각형
  noFill();
  let triAlpha = 70 + sin(t * 1.2) * 30;
  stroke(55, 90, 100, triAlpha);
  strokeWeight(50);
  triangle(350, 20, 590, 50, 480, 160);
}