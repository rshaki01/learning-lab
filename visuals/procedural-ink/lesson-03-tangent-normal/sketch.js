// Lesson 2 — type your code below.
function setup() {
    createCanvas(600, 400);
    noLoop();
}

function draw() {
background('#f2ece0');
  stroke('#1b1a17');
  strokeWeight(1.4);

  // Left: a triangle, with each point's normal drawn as a little tick.
  const sides = [
    makePoints(60, 340, 170, 120, 20),
    makePoints(170, 120, 280, 340, 20),
    makePoints(60, 340, 280, 340, 20),
  ];
  for (const side of sides) {
    addDirections(side);
    drawPoints(side);
    drawNormals(side, 15);
  }

  // Right: the same triangle and a vertical line, shaken along their normals.
  const shaky = [
    makePoints(330, 340, 440, 120, 10),
    makePoints(440, 120, 550, 340, 10),
    makePoints(550, 340, 330, 340, 10),
    makePoints(580, 40, 580, 360, 10),
  ];
  for (const side of shaky) {
    addDirections(side);
    shake(side, 3);
    drawPoints(side);
    addDirections(side);
    drawNormals(side, 10);
  }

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

// Give every point its tangent (tx, ty) and normal (nx, ny), each 1 px long.
function addDirections(points) {
  const n = points.length;
  for (let i = 0; i < n; i++) {
    const prev = points[max(i - 1, 0)];       // the first point has no "before"
    const next = points[min(i + 1, n - 1)];   // the last point has no "after"
    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    const len = dist(0, 0, dx, dy);           // length of (dx, dy)

    points[i].tx = dx / len;                  // tangent: heading, 1 px long
    points[i].ty = dy / len;
    points[i].nx = -points[i].ty;             // normal: tangent turned 90°
    points[i].ny = points[i].tx;
  }
}

// Draw a short line from each point along its normal.
function drawNormals(points, size) {
  for (const p of points) {
    line(p.x, p.y, p.x + p.nx * size, p.y + p.ny * size);
  }
}

// Push each point sideways, along its own normal, by up to `amount` px.
function shake(points, amount) {
  for (const p of points) {
    const r = random(-amount, amount);
    p.x += p.nx * r;
    p.y += p.ny * r;
  }
}