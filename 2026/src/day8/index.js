import { getFile } from "../../../utils/bun/utils.js";

const map = await getFile(import.meta.dir);
const [seedLine, startLine, lengthLine] = map.split("\n");

let passwordString = seedLine.split(": ")[1];
const passStart = Number.parseInt(startLine.split(": ")[1]);
const passLength = Number.parseInt(lengthLine.split(": ")[1]);

let n = 1;

while (true) {
  if (passwordString.length > passLength + passStart) {
    break;
  }

  passwordString += passwordString
    .slice(n - 1, n + n - 1)
    .split("")
    .reverse()
    .join("");
  n += 1;
}

const part1 = passwordString.slice(passStart - 1, passStart + passLength - 1);
console.log("Part 1", part1);
