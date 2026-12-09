# Lesson 3: Which way is sideways? Tangent and normal

Lesson 2's experiment 2 found the problem: pushing points up and down only
shows as shake when the push goes **across** the line. On a horizontal line
that works, on a steep line it barely shows, and on a vertical line it doesn't
show at all.

The fix is to stop choosing x or y. Instead, at every point, work out two
directions from the line itself:

- the **tangent**: which way the line is heading at that point
- the **normal**: straight out to the side of it, at 90°

Then push each point along its own normal. Every line gets the same shake,
whatever direction it points.

## The one idea: direction, then turn 90°

**Tangent.** At point `i`, look at the point before it and the point after
it. The step from one to the other is the direction the line is heading:

```js
dx = next.x - prev.x;
dy = next.y - prev.y;
```

That direction has some length (about 20 px if the points are 10 px apart).
Divide both numbers by that length and you get the same direction, but exactly
**1 px long**. A direction that's 1 long is called a *unit vector*. It's
useful because multiplying it by 3 then means "3 px that way", exactly.

**Normal.** To turn a direction 90°, swap its numbers and flip the sign of
one: `(x, y)` becomes `(-y, x)`.

| tangent (heading) | normal `(-y, x)` |
|---|---|
| `(1, 0)` right | `(0, 1)` down |
| `(0, 1)` down | `(-1, 0)` left |
| `(-1, 0)` left | `(0, -1)` up |

Each time it turns clockwise on screen (remember y points down). It works for
any direction in between too, like a diagonal, which is the point.

## Type this into `sketch.js`

`sketch.js` starts as a copy of your lesson 2. Keep `setup()`, `makePoints()`,
`drawPoints()` and `drawDots()`. Replace `draw()` and add the three new
functions.

```js
function draw() {
  background('#f2ece0');
  stroke('#1b1a17');
  strokeWeight(1.4);

  // Left: a triangle, with each point's normal drawn as a little tick.
  const sides = [
    makePoints(60, 340, 170, 120, 20),
    makePoints(170, 120, 280, 340, 20),
    makePoints(280, 340, 60, 340, 20),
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
```

On the left you should see a triangle with a comb of ticks along every side,
all pointing inwards. On the right, every side and the vertical line should
look equally shaky.

## How it fits together

- **`addDirections` adds to the points; it doesn't replace them.** Each
  `{x, y}` becomes `{x, y, tx, ty, nx, ny}`. Later functions read whatever
  they need from it.
- **`shake` is lesson 1's nudge, but sideways.** Before, it was
  `p.y += r`: move `r` px in y. Now it's "move `r` px along the normal":
  `nx * r` in x and `ny * r` in y. For a horizontal line the normal is
  `(0, 1)`, which turns it back into `p.y += r`. That's why lesson 1's
  horizontal line worked by luck.
- **Why every point gets its own directions.** On a straight line they're all
  the same, so this looks like extra work. But strokes won't stay straight: on
  a curve, the direction changes at every point, and so does "sideways".
  Lesson 8 depends on it.

## Experiment: break it on purpose

1. Reverse the left triangle's base: `makePoints(60, 340, 280, 340, 20)`. What
   happens to its ticks? Why? (Compare with your lesson 0 answer about
   reversing a line.)
2. Don't run anything for this one. For the first point (`i = 0`), what are
   `prev` and `next`? And for the last point? What would go wrong without
   `max` and `min`?
3. In the shaky loop, after `drawPoints(side)`, add these two lines:
   ```js
   addDirections(side);
   drawNormals(side, 10);
   ```
   This works out the directions again, after the shaking, and draws them.
   How do these ticks compare with the ones on the left triangle? Why?

## What I noticed
1. The ticks are now facing downwards. The line is now reversed, so the points become negative. For this reason, the normals also have a negative value.

2. For the first point, prev is the point itself (there's nothing before it) and next is the point after it. From the second point onwards, prev is the point before and next is the point after. For the last point, next is the point itself (there's nothing after it). Without max and min, the first point would ask for points[-1] and the last for points[n]. Those don't exist (undefined), so the code would crash.

3. The normal tickets themselves have a shake to it. This is expected because after shake, it alters the values for p.x and p.y so when we add directions and call draw normals, the normals will be drawn according to the new p.x p.y values

