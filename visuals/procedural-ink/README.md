# Procedural Ink

Learning procedural illustration with p5.js: code that draws pen-and-ink
landscapes (huts, grass, trees, water) from rules instead of by hand.

Each lesson folder can be opened on its own: double-click its `index.html`.
Each one builds on the one before.

## Lessons

| # | Lesson | Idea |
|---|--------|------|
| 0 | [p5 basics](lesson-00-p5-basics/) | `setup` / `draw`, the canvas, coordinates (y points down) |
| 1 | [A line made of points](lesson-01-line-from-points/) | Why `line()` looks fake; a stroke as an array of points |
| 2 | [Points along any line](lesson-02-lerp/) | `lerp`, `dist`, points that always reach the end |
| 3 | [Tangent and normal](lesson-03-tangent-normal/) | Which way the line heads, which way is sideways; shake that works in any direction |
| 4 | Giving a line width | Push points out left and right, fill the outline |
| 5 | Tapered ends | Width envelope, `smoothstep` |
| 6 | Hand wobble and pressure | `random()` vs. Perlin `noise()` |
| 7 | Imperfections | Overshoot, slightly bowed "straight" lines |
| 8 | Shapes | Curves, grass flicks, loops that don't quite close |

Then: hatching, trees, water, ground and grass, a full scene.
