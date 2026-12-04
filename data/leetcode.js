// LeetCode problems linked to each lesson.
// Your progress lives here: set solved: true and solvedOn: "YYYY-MM-DD",
// or tick the box on the site and use "Export progress" to regenerate this file.
// solution: optional path to your own code, e.g. "solutions/0867-transpose-matrix.java"
window.LEETCODE = [
  {
    "id": 867, "title": "Transpose Matrix", "slug": "transpose-matrix", "difficulty": "Easy", "lesson": 1,
    "concept": "Rows vs columns",
    "why": "Swap rows and columns. An H × W image becomes W × H. This is exactly the img[r, c] vs (x, y) swap.",
    "hint": "Output has shape (W, H): out[c][r] = in[r][c].",
    "solved": false, "solvedOn": null, "solution": null
  },
  {
    "id": 566, "title": "Reshape the Matrix", "slug": "reshape-the-matrix", "difficulty": "Easy", "lesson": 1,
    "concept": "Shape H × W",
    "why": "Like NumPy reshape: same numbers, new shape. Teaches how a 2D image is stored as one long list of values.",
    "hint": "Pixel number k sits at row k / W, column k % W.",
    "solved": false, "solvedOn": null, "solution": null
  },
  {
    "id": 832, "title": "Flipping an Image", "slug": "flipping-an-image", "difficulty": "Easy", "lesson": 1,
    "concept": "Pixels and values",
    "why": "Mirror a binary image left to right, then invert it (0 ↔ 1). Same idea as 255 − v for 8-bit images.",
    "hint": "Flipping only touches columns; each row is reversed on its own.",
    "solved": false, "solvedOn": null, "solution": null
  },
  {
    "id": 733, "title": "Flood Fill", "slug": "flood-fill", "difficulty": "Easy", "lesson": 1,
    "concept": "Pixel grid, neighbours",
    "why": "The paint-bucket tool: recolour a region of connected pixels that share the same value.",
    "hint": "Neighbours of (r, c) are (r±1, c) and (r, c±1). Stay inside 0..H−1 and 0..W−1.",
    "solved": false, "solvedOn": null, "solution": null
  },
  {
    "id": 48, "title": "Rotate Image", "slug": "rotate-image", "difficulty": "Medium", "lesson": 1,
    "concept": "Indexing",
    "why": "Rotate an n × n image by 90° in place. A real image operation done with index maths only.",
    "hint": "Transpose, then reverse each row.",
    "solved": false, "solvedOn": null, "solution": null
  },
  {
    "id": 661, "title": "Image Smoother", "slug": "image-smoother", "difficulty": "Easy", "lesson": 1,
    "concept": "Preview of S1 (filtering)",
    "why": "Replace each pixel by the average of its 3 × 3 neighbourhood: a blur filter. Comes back in lesson S1.",
    "hint": "Count only the neighbours that exist at the borders.",
    "solved": false, "solvedOn": null, "solution": null
  },
  {
    "id": 835, "title": "Image Overlap", "slug": "image-overlap", "difficulty": "Medium", "lesson": 1,
    "concept": "Shifting images",
    "why": "Slide one binary image over another and count overlapping 1s. Translation in pixel coordinates.",
    "hint": "Try every shift (dx, dy) from −(n−1) to n−1.",
    "solved": false, "solvedOn": null, "solution": null
  }
];
