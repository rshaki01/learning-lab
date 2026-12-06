// Lesson 1 — type your code below.
function setup() {
    createCanvas(600, 400);
    noLoop();
}

function draw() {
    background('#f2ece0');

    stroke('#1b1a17');
    strokeWeight(1.4);

    //1. The perfect line
    line (50, 100, 550, 100);

    //2. The same line built from 10px apart (bc of step)
    const points = makePoints(50, 550, 200, 10);
    drawPoints(points);
   
    //3. Shaky line
    const shaky = makePoints(50, 550, 300, 10);
    console.log(shaky);
    for (const p of shaky) {
        p.y += random(-8, 8);
    }
    drawPoints(shaky);

}

// this creates points at the same height "y".
// steps is the gap between each point
function makePoints(x1, x2, y, step) {
    const points = [];
    for (let x = x1; x <= x2; x += step) {
        points.push({x: x, y: y});
    }
    return points;
}

// this creates the lines from point to point 
function drawPoints(points) {
    for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        line(a.x, a.y, b.x, b.y);
    }
}