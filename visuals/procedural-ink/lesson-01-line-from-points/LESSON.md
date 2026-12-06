# Lesson 1: A line made of points

In lesson 0 you found what makes `line()` look fake: it's perfectly straight
and perfectly consistent. The cause is that `line()` gives you only two points
to control, the start and the end. Everything in between is drawn by the
computer, and the computer draws it perfectly.

The fix is to build the line yourself from lots of points close together, so
that every point in between is yours to move.

## Type this into `sketch.js`

`sketch.js` starts as a copy of your lesson 0. Keep `setup()`, replace
`draw()`, and add the two new functions below it.

```js
function draw() {
  background('#f2ece0');
  stroke('#1b1a17');
  strokeWeight(1.4);

  // 1. The p5 way: one perfect line.
  line(50, 100, 550, 100);

  // 2. The same line, built from points 10 px apart.
  const points = makePoints(50, 550, 200, 10);
  drawPoints(points);

  // 3. The same again, with every point nudged up or down a little.
  const shaky = makePoints(50, 550, 300, 10);
  for (const p of shaky) {
    p.y += random(-1.5, 1.5);
  }
  drawPoints(shaky);
}

// Points every `step` px along a horizontal line at height y.
function makePoints(x1, x2, y, step) {
  const points = [];
  for (let x = x1; x <= x2; x += step) {
    points.push({ x: x, y: y });
  }
  return points;
}

// Join each point to the next one with a short line.
function drawPoints(points) {
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    line(a.x, a.y, b.x, b.y);
  }
}
```

Open `index.html`. You should see three lines. The top two look identical.
The bottom one is slightly uneven, and it changes every time you reload.

## The one idea: a line is a list of points

Lines 1 and 2 look the same, but they're built differently. Line 1 is two
numbers' worth of control. Line 2 is 51 points, and you can move each one.

That's the whole trick behind procedural ink. From now on a stroke is an array
of `{ x, y }` points. Every later lesson either changes how the points are
made, moves them, or changes how they're drawn. `line()` only ever gets used
for the tiny pieces between neighbouring points, where it's too short for its
perfection to show.

## Experiment: break it on purpose

1. In the shaky line, change the step from `10` to `50`, then to `2`. How does
   the line's character change? Why?
2. Put the step back to `10` and change `random(-1.5, 1.5)` to `random(-8, 8)`.
   Does it look like a shaky hand now? If not, what's wrong with it? (Hint:
   think about how each point's position relates to its neighbour's.)
3. `makePoints` can only make horizontal lines. Don't write code, just think:
   what would it need to work out to place points along a line from
   `(50, 50)` to `(550, 350)`?

## What I noticed

1. There is less variances in how shaky the line is. This is because there are actually less points now. There are 11 points. 10 lines. Changing it to 2, means there are 251 points and 250 lines, so there is more variances in the line's height position.

2. It somewhat looks like a shaky hand but the different in height for each line is larger.

3. It would need an x1 of 550 and a y of 350.


