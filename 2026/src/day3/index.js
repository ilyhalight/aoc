import { getFile } from "../../../utils/bun/utils.js";

const map = await getFile(import.meta.dir);
const lines = map.split("\n");

const points = [];

for (let i = 0; i < lines.length; i++) {
  let line = lines[i];
  for (let j = 0; j < line.length; j++) {
    const char = line[j];
    if (char === "#") {
      points.push({ x: j, y: i });
    }
  }
}

const getSquare = (point, size) => {
  const { x, y } = point;
  return [
    { x, y },
    { x, y: y + size },
    { x: x + size, y },
    { x: x + size, y: y + size },
  ];
};

const checkSquare = (point, size) => {
  return getSquare(point, size).every((point) => {
    return points.some((p) => p.x === point.x && p.y === point.y);
  });
};

const maxSquare = Math.min(
  lines[0].length,
  Math.max(...points.map((point) => point.x)),
  Math.max(...points.map((point) => point.y)),
);

console.log("Max size", maxSquare);
const squares = [];

for (const point of points) {
  for (let size = 1; size <= maxSquare; size++) {
    const isSquare = checkSquare(point, size);
    // console.log("checking", point, size, isSquare);
    if (isSquare) {
      squares.push({ point, size });
      // console.log("Found square", point, size);
    }
  }
}

console.log("Part 1", squares.length);
