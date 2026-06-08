function setup() {
    createCanvas(600, 400); 
  }
  
  function draw() {
    background(245, 240, 255);
    
    noStroke()
  
    // 머리
    fill(20, 20, 20);
    ellipse(300, 220, 260, 260);
    quad(360, 260, 420, 240, 410, 380, 340, 350); 
    quad(240, 260, 180, 240, 190, 380, 260, 350); 
    
    // 옷
    fill(200, 230, 255);
    triangle(300, 300, 180, 350, 420, 350); 
    rect(180, 350, 240, 120); 
    
    // 귀
    fill(225, 200, 185);
    ellipse(390, 220, 30, 40);
    ellipse(210, 220, 30, 40);
  
    // 목 
    rect(270, 270, 60, 50);
    arc(300, 320, 60, 30, 0, PI);
    
    // 얼굴
    fill(250, 230, 220);
    ellipse(300, 220, 180, 200);
    
    // 귀걸이
    fill(240, 240, 240);
    circle(390, 230, 6);
    circle(210, 230, 6);
    
    // 앞머리
    fill(20, 20, 20);
    arc(260, 180, 140, 160, radians(140), radians(330)); 
    arc(340, 180, 140, 160, radians(210), radians(30)); 
    
    // 볼터치
    fill(250, 200, 200, 100);
    ellipse(350, 250, 40, 25); 
    ellipse(250, 250, 40, 25); 
    
    // 눈
    fill(255, 255, 255);
    ellipse(260, 220, 45, 30); 
    ellipse(340, 220, 45, 30); 
    
    fill(120, 90, 70);
    ellipse(260, 220, 22, 30); 
    ellipse(340, 220, 22, 30); 
    
    // 쌍커풀, 속눈썹
    stroke(110, 70, 50);
    noFill();
    strokeWeight(1.5);
    arc(260, 210, 45, 15, radians(190), radians(350)); 
    arc(340, 210, 45, 15, radians(190), radians(350)); 
    
    strokeWeight(3);
    arc(260, 215, 45, 20, radians(185), radians(350)); 
    arc(340, 215, 45, 20, radians(185), radians(350)); 
    
    
    // 눈동자 디테일
    noStroke()
    fill(80, 50, 30);
    ellipse(260, 220, 10, 14); 
    ellipse(340, 220, 10, 14); 
    
    fill(255);
    circle(255, 215, 5); 
    circle(335, 215, 5); 
    
    // 코
    stroke(220, 180, 180);
    strokeWeight(2);
    arc(300, 245, 10, 10, radians(200), radians(360)); 
    
    // 입 
    stroke(230, 140, 140);
    strokeWeight(2);
    noFill();
    arc(300, 280, 40, 20, 0, PI);
  }