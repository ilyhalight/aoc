import { getFile } from "../../../utils/bun/utils.js";

const input = await getFile(import.meta.dir);
const nums = input.split("\n");
const checked = new Set();
const counter = new Map();

for (const element of nums) {
  if (checked.has(element)) {
    continue;
  }

  counter.set(element, nums.filter((e) => e === element).length);
}

const sorted = Object.values(Array.from(counter)).sort(([, a], [, b]) => b - a);
const calcAnswer = (arr) =>
  arr.reduce((res, val) => res * Number.parseInt(val), 1);

console.log("Part 1:", calcAnswer(sorted.slice(0, 3)));

console.log("Part 2:", calcAnswer(sorted.slice(sorted.length - 3)));
