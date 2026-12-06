// Lesson 2 — type your code below.
function setup() {
    createCanvas(600, 400);
    noLoop();
}

function draw() {
    background('#f2ece0');
    stroke('#1b1a17');
    strokeWeight(1.4);

    // A diagonal, from top-left to bottom-right
    const diagonal = makePoints(50, 50, 550, 350, 10);
    drawPoints(diagonal);

     // A triangle: three lines in three directions, all from the same helper.
    const left = makePoints(60, 360, 180, 160, 20);
    const right = makePoints(180, 160, 300, 360, 20);
    const base = makePoints(300, 360, 60, 360, 20);
    for (const p of left) {
     p.y += random(-3, 3);
    }
    drawPoints(left);
    drawPoints(right);
    
    drawPoints(base);

    const verticalLine = makePoints(560, 40, 560, 360, 10);
    for (const p of verticalLine) {
     p.y += random(-3, 3);
    }
    console.log(verticalLine);
    drawPoints(verticalLine);
   
    // Show where the triangle's points are.
    strokeWeight(5);
    drawDots(left);
    drawDots(right);
    drawDots(base);

}

// Points from (x1, y1) to (x2, y2), about `step` px apart.
function makePoints(x1, y1, x2, y2, step) {
    const length = dist(x1, y1, x2, y2); // how long line is, in px
    const n = max(1, round(length / step)); // how many gaps between points
    const points = [];

    for (let i = 0; i <= n; i++) {
        const t = i / n;
        points.push({
            x: lerp(x1, x2, t),
            y: lerp(y1, y2, t),
        });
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

// Draw a dot on every point so you can see them.
function drawDots(points) {
    for (const p of points) {
        point(p.x, p.y);
    }
}