# Lesson 0: How p5 draws

p5 is a library that looks for functions with certain names in your code and
calls them for you:

- **`setup()`** runs once, when the page loads. Use it to create the canvas.
- **`draw()`** runs over and over, about 60 times a second. That's what you'd
  use for animation.

We're making still images, so we tell p5 to call `draw()` only once.

## Type this into `sketch.js`

```js
function setup() {
  createCanvas(600, 400); // width, height in pixels
  noLoop();               // run draw() once, not 60 times a second
}

function draw() {
  background('#f2ece0'); // paper colour

  stroke('#1b1a17');     // ink colour for lines
  strokeWeight(1.4);     // line thickness in px

  line(50, 50, 550, 50);   // from (50, 50) to (550, 50)
  line(50, 50, 50, 350);
  circle(300, 200, 80);    // centre x, centre y, diameter
}
```

Open `index.html` in a browser. You should see a cream sheet with a line
along the top, a line down the left side, and a circle.

## The one idea: coordinates

The point **(0, 0) is the top-left corner**. **x increases to the right** and
**y increases downward**, the opposite of school graphs. So
`line(50, 50, 50, 350)` starts near the top and goes *down*.

Every drawing comes down to calculating which numbers to put in calls like
these. A procedural illustration is code that works out those numbers by
following rules, instead of you placing each one by hand.

## Experiment: break it on purpose

1. Change `line(50, 50, 50, 350)` to `line(50, 350, 50, 50)`. Does anything
   change? Why not?
2. Delete `noLoop()`, then put `circle(random(600), random(400), 10);` at the
   end of `draw()`. Watch what happens, and think about why. Then put
   `noLoop()` back.
3. Compare your line with a real pen-and-ink drawing. List two or three
   things that make the p5 line look like a computer drew it. That list is the
   plan for lesson 1.

## What I noticed
1. Nothing changes because the x1 y1 and x2 y2 are just flipped and the points are still identical. The directions may have changed but the end result is the same.
2. It loops 60 times per second showing 60 variations of where the circle is generated as the points are randomly generated.
3. These lines do not resemble a real life illustrations because they are perfectly straight and they are consistent. 