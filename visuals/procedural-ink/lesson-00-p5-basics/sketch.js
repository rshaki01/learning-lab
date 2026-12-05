// Lesson 0 — type your code below.
function setup() {
    createCanvas(600, 400);
    noLoop();
}

function draw() {
    background('#f2ece0');

    stroke('#1b1a17');
    strokeWeight(1.4);

    line(50, 50, 550, 50);   // from (50, 50) to (550, 50)
    line(50, 50, 50, 350);
    fill(255, 204, 0);
    circle(300, 200, 80);
    line(50, 350, 550, 350);
    line(550, 50, 550, 350);
   

}