# Lesson 2: Points along any line, with `lerp`

Your answer to lesson 1's experiment 3: `makePoints` needs a `y1` and a `y2`.
Once y changes along the line too, stepping x and keeping y the same doesn't
work any more. Each point has to work out both its x and its y, a fraction
of the way from the start to the end. p5 has a function for exactly that.

## The one idea: `lerp`

`lerp(a, b, t)` gives you the number a fraction `t` of the way from `a` to
`b`. (The name is short for *linear interpolation*.)

```
lerp(a, b, t) = a + (b - a) * t
```

| call | result | why |
|---|---|---|
| `lerp(50, 550, 0)` | 50 | 0 of the way: the start |
| `lerp(50, 550, 0.5)` | 300 | halfway |
| `lerp(50, 550, 1)` | 550 | all the way: the end |

To find a point on a line, lerp x and y **with the same `t`**:

```js
x = lerp(x1, x2, t);
y = lerp(y1, y2, t);
```

From `(50, 50)` to `(550, 350)` with `t = 0.5`, that gives `(300, 200)`,
exactly halfway along the diagonal. Run `t` from 0 to 1 in small steps and you
get every point along the line, in any direction.

## Type this into `sketch.js`

`sketch.js` starts as a copy of your lesson 1. Replace `draw()` and
`makePoints()`, keep `drawPoints()`, and add `drawDots()`.

```js
function draw() {
  background('#f2ece0');
  stroke('#1b1a17');
  strokeWeight(1.4);

  // A diagonal, from top-left to bottom-right.
  const diagonal = makePoints(50, 50, 550, 350, 10);
  drawPoints(diagonal);

  // A triangle: three lines in three directions, all from the same helper.
  const left = makePoints(60, 360, 180, 160, 20);
  const right = makePoints(180, 160, 300, 360, 20);
  const base = makePoints(300, 360, 60, 360, 20);
  drawPoints(left);
  drawPoints(right);
  drawPoints(base);

  // Show where the triangle's points are.
  strokeWeight(5);
  drawDots(left);
  drawDots(right);
  drawDots(base);
}

// Points from (x1, y1) to (x2, y2), about `step` px apart.
function makePoints(x1, y1, x2, y2, step) {
  const length = dist(x1, y1, x2, y2);      // how long the line is, in px
  const n = max(1, round(length / step));   // how many gaps between points
  const points = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;                        // 0 at the start ... 1 at the end
    points.push({
      x: lerp(x1, x2, t),
      y: lerp(y1, y2, t),
    });
  }
  return points;
}

// Draw a dot on every point, so you can see them.
function drawDots(points) {
  for (const p of points) {
    point(p.x, p.y);
  }
}
```

You should see a diagonal across the canvas and a triangle in the bottom
left, with a dot on each of the triangle's points.

## How `makePoints` changed

- **The loop counts points (`i`), not pixels (`x`).** In lesson 1, `x` went up
  by `step` each time. That only works when the line runs along x. Now `i` goes
  0, 1, 2 … n, and `t = i / n` goes from 0 to 1. Both x and y come from `t`.
- **`dist()` measures the line.** The diagonal from `(50, 50)` to `(550, 350)`
  is about 583 px long, not 500, because it goes down as well as across.
  `dist()` works that out (it's Pythagoras: `sqrt(dx² + dy²)`).
- **`n` is rounded, so the last point always lands on the end.** 583 / 10 is
  58.3, which rounds to 58 gaps. The points end up 10.05 px apart instead of
  exactly 10, but the line reaches `(550, 350)` exactly. In lesson 1, a step
  that didn't divide evenly left the line short. `max(1, ...)` makes sure even
  a tiny line has at least one gap, so it gets a start and an end point.

## Experiment: break it on purpose

1. Change the triangle's step from `20` to `50`, then to `7`. Look at the
   dots at the three corners. Is there always a point exactly on each corner?
   Why?
2. Add this before `drawPoints(base)`, then the same for `left`:
   ```js
   for (const p of base) {
     p.y += random(-3, 3);
   }
   ```
   The base looks shaky. Does `left` look as shaky? Now try it on a vertical
   line, `makePoints(560, 40, 560, 360, 10)`. What happens, and why? (Hint:
   which way is each point being pushed, compared with the direction of its
   line?)
3. Before running these in the console (F12), guess the answers:
   `lerp(0, 100, 0.25)`, `lerp(100, 0, 0.25)`, `lerp(0, 100, 1.5)`.
   p5 functions only work in the console after the sketch has loaded, so run
   them with the page open.

## What I noticed

1. Yes there is always a point at the corner. This is because t always starts at 0 (the start) of the line and ends at 1 (the end of the line)
2. Left doesn't look shaky. The vertical line doesn't look shaky because the X stays the same and we're adjusting Y. The shake occurs but it pushes the points up and down.
3. 25, 75, 150