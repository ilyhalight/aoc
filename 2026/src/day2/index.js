import { getFile } from "../../../utils/bun/utils.js";

const program = await getFile(import.meta.dir);
const pattern = "roygbv";
const poses = pattern.split("");

let pos = "r";

const calcDistance = (nextPos) => {
  if (nextPos === pos) {
    return poses.length;
  }

  const curIdx = poses.indexOf(pos);
  const nextIdx = poses.indexOf(nextPos);
  if (nextIdx > curIdx) {
    return nextIdx - curIdx;
  }

  return poses.length - curIdx + nextIdx;
};

const move = (nextPos) => {
  const distance = calcDistance(nextPos);
  pos = nextPos;
  return distance;
};

const run = (program) => {
  pos = "r";
  let result = 0;

  for (const point of program) {
    // console.log(`moving ${pos} --> ${point}`);
    const distance = move(point);
    result += distance;
  }

  return result;
};

const raarrange = (program) => {
  const uniqPints = new Set(program.split(""));
  const priorities = Array.from(uniqPints)
    .filter((point) => point !== "r")
    .sort((a, b) => {
      return poses.indexOf(b) - poses.indexOf(a);
    });
  priorities.unshift("r");

  return program
    .split("")
    .sort((a, b) => {
      return priorities.indexOf(a) > priorities.indexOf(b);
    })
    .join("");
};

const answer1 = run(program);

console.log("Part 1:", answer1);

const rearranged = raarrange(program);
const answer2 = run(rearranged);

console.log("Part 2:", answer2);
