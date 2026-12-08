let roadWidth= 400;

let playerXpos= 50;
let playerYpos;
let playerWidth= 70;
let playerHeight= 100;

let playerTurnSpeed= 0.5;

let enemyXpos= 50;
let enemyYpos;
let enemyWidth= 70;
let enemyHeight= 100;

let enemyTurnSpeed= 25;

let enemy2Xpos= 500;
let enemy2Ypos;
let enemy2Width= 70;
let enemy2Height= 100;

let enemy2TurnSpeed= 20;

let enemy3Xpos= 500;
let enemy3Ypos;
let enemy3Width= 70;
let enemy3Height= 100;

let enemy3TurnSpeed= 15;

let lineX= enemyTurnSpeed * 0.8;


let point= 0;
let pointSpeed = 0.1;
let pointAccelerate = 0;
let pointAccelerateGap = 80;
let pointAccelerateGapMultiplier = 1.1;


let speedMultiplier= 1.5;

let d;

let crashed= false;

let gameState="START"







function setup(){
    createCanvas( windowWidth, windowHeight);

    playerYpos= height/2;


    enemyXpos= random((height/2)-roadWidth/2.5,(height/2) + roadWidth/2.5);
    enemyYpos = random((height/2)-roadWidth/2.5,(height/2) + roadWidth/2.5);
    
    enemy2Xpos= random((height/2)-roadWidth/2.5,(height/2) + roadWidth/2.5);
    enemy2Ypos = random((height/2)-roadWidth/2.5,(height/2) + roadWidth/2.5);

    enemy3Xpos= random((height/2)-roadWidth/2.5,(height/2) + roadWidth/2.5);
    enemy3Ypos = random((height/2)-roadWidth/2.5,(height/2) + roadWidth/2.5);
}

function draw(){

    if(gameState === "START"){
        textAlign(CENTER);
        textSize(50);  
        text("Don't crash!!!", width / 2, height / 2);
        textSize(20);
        text("Press space to start", width / 2, 500);
    
    } else{
    
    
        playerYpos = constrain(playerYpos,(height/2)-roadWidth/2.5,(height/2) + roadWidth/2.5);
        
        
        
        

        background( 85, 164, 38 );
        if(gameState==="PLAY"){
            if(keyIsDown("w") || keyIsDown("W")){
                playerYpos=playerYpos-playerTurnSpeed*deltaTime;

            }
            if(keyIsDown("s") || keyIsDown("S")){
                playerYpos= playerYpos+playerTurnSpeed*deltaTime;

            }
            if(keyIsDown("d") || keyIsDown("D")){
                playerXpos= playerXpos+playerTurnSpeed*deltaTime;
            }

            if(keyIsDown("a") || keyIsDown("A")){
                playerXpos= playerXpos-playerTurnSpeed*deltaTime;
            }
        }
        
        
        textSize(30);
        fill(255);
        text("Points:" + round(point), 100, 100);
        if(gameState==="PLAY"){

            point += pointSpeed;
            pointAccelerate += pointSpeed;
            if(pointAccelerate>=pointAccelerateGap){
                pointAccelerate = 0;
                pointAccelerateGap *= pointAccelerateGapMultiplier;

                enemyTurnSpeed *= speedMultiplier;
                enemy2TurnSpeed *= speedMultiplier;
                enemy3TurnSpeed *= speedMultiplier;
            }


        } 
        
        fill(75);
        noStroke();
        rect(0, (height/2)-roadWidth/2, width, roadWidth );

        stroke(255);
        strokeWeight(3);  
        line(0, height/2, width/4, height/2);
        line(600, height/2, 600 + width/4, height/2);
        line(1200, height/2, 1200+ width/4, height/2);
        noStroke();


        //fill(255, 125, 125);
       // rect(playerXpos,playerYpos - playerWidth/2, playerHeight,playerWidth);
        drawCar();    

        fill(125, 125, 255);
        rect(enemyXpos,enemyYpos - enemyWidth/2, enemyHeight,enemyWidth);

        fill(255, 255, 125);
        rect(enemy2Xpos,enemy2Ypos - enemy2Width/2, enemy2Height,enemy2Width);

        fill(3, 252, 102 );
        rect(enemy3Xpos,enemy3Ypos - enemy3Width/2, enemy3Height*3,enemy3Width*1.3);

        if(gameState==="PLAY"){
            enemyXpos -= enemyTurnSpeed;
            enemy2Xpos -= enemy2TurnSpeed;
            enemy3Xpos -= enemy3TurnSpeed;
        }

        if(enemyXpos<0-width/2){
            enemyXpos= width*1.5;
            enemyYpos = random((height/2)-roadWidth/2.5,(height/2) + roadWidth/2.5);
        }

        if(enemy2Xpos<0-width/2){
            enemy2Xpos= width*1.5;
            enemy2Ypos = random((height/2)-roadWidth/2.5,(height/2) + roadWidth/2.5);
        }

        if(enemy3Xpos<0-width/2){
            enemy3Xpos= width*1.5;
            enemy3Ypos = random((height/2)-roadWidth/2.5,(height/2) + roadWidth/2.5);
        }

        d=dist(playerXpos, playerYpos, enemyXpos, enemyYpos,);
        if(d< playerWidth){
            gameState= "GAMEOVER";
        }

        d=dist(playerXpos, playerYpos, enemy2Xpos, enemy2Ypos);
        if(d< playerWidth){
            gameState= "GAMEOVER";
        }

        d=dist(playerXpos, playerYpos, enemy3Xpos, enemy3Ypos);
        if(d< playerWidth){
            gameState= "GAMEOVER";
        }

    
        
        if(gameState === "GAMEOVER" ){
            textAlign(CENTER);
            fill(0,0,0, 200);
            rect(0, 0, width);
            textSize(80);
            fill(255, 0, 0);
            text("Crashed!!", width / 2, height /2);
            textSize(45);
            fill(255);
            text("Points:" + round(point), width/2, 500);
              
        }

        if( gameState === "PAUSED"){
            textAlign(CENTER);
            fill(0,0,0, 200);
            rect(0, 0, width);
            textSize(80);
            fill(255, 0, 0);
            text("PAUSED", width / 2, height /2);
            textSize(45);
            fill(255);
            text("Points:" + round(point), width/2, 500);
              
        }

    }    

    
}

function keyPressed(){
    if(keyCode === 32 ){
        reset();
    }

    if(key === "e" || key === "E"){ 
        if(gameState === "PLAY"){
            gameState = "PAUSED";
            crashed===true;
        }

        else if(gameState === "PAUSED"){
            gameState = "PLAY";
            crashed===false;
        }

        else{

        }
    }

    
    }

    
        function drawCar() {
            push();
            rectMode(CENTER);
            
          
            fill(40);
            rect(playerXpos - playerHeight * 0.3, playerYpos - playerWidth * 0.55, 12, 6);
            rect(playerXpos + playerHeight * 0.3, playerYpos - playerWidth * 0.55, 12, 6);
            rect(playerXpos - playerHeight * 0.3, playerYpos + playerWidth * 0.55, 12, 6);
            rect(playerXpos + playerHeight * 0.3, playerYpos + playerWidth * 0.55, 12, 6);
          
            
            fill(255, 125, 125);
            rect(playerXpos, playerYpos, playerHeight, playerWidth, 5); 
          
            
            fill(200, 230, 255);
            rect(playerXpos + playerHeight * 0.15, playerYpos, playerHeight * 0.25, playerWidth * 0.8, 2);
            pop();
          

    }




function reset(){

    
    playerXpos= 50;
    playerWidth= 70;
    playerHeight= 100;
    playerTurnSpeed= 0.5;

    enemyXpos= width-50;
    enemyWidth= 70;
    enemyHeight= 100;
    enemyTurnSpeed= 25;

    enemy2Xpos= width-30;
    enemy2Width= 70;
    enemy2Height= 100;
    enemy2TurnSpeed= 20;

    enemy3Xpos= width-40;
    enemy3Width= 70;
    enemy3Height= 100;
    enemy3TurnSpeed= 15;

    crashed= false;
    gameState="PLAY";
    point= 0;

    pointAccelerate = 0;
    pointAccelerateGap = 80;
    pointAccelerateGapMultiplier = 1.1;
    speedMultiplier = 1.1;

}