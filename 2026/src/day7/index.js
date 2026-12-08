import { getFile } from "../../../utils/bun/utils.js";

const map = await getFile(import.meta.dir);
const lines = map.split("\n");

let shovel;

const parseStrCord = (cord) => cord.split(",").map((val) => Number.parseInt(val));

// SHOVEL is between F and C
const parseBetween = (instruct) => {
  const [name, twoCords] = instruct.split(" is between ");
  const [cord1, cord2] = twoCords.split(" and ");
  if (!allCords.has(cord1) || !allCords.has(cord2)) {
    return true;
  }

  if (!cords.has(cord1) || !cords.has(cord2)) {
    return false;
  }

  const [cord1X, cord1Y] = cords.get(cord1);
  const [cord2X, cord2Y] = cords.get(cord2);

  const x = (cord1X + cord2X) / 2;
  const y = (cord1Y + cord2Y) / 2;
  cords.set(name, [x, y]);
  return true;
};

// C is -91,+60 from D
const parseFrom = (instruct) => {
  const [nameWithOffset, cord] = instruct.split(" from ");
  const [name, offset] = nameWithOffset.split(" is ");
  if (!allCords.has(cord)) {
    return true;
  }

  if (!cords.has(cord)) {
    return false;
  }

  const [parentX, parentY] = cords.get(cord);
  const [offsetX, offsetY] = parseStrCord(offset);
  const x = parentX + offsetX;
  const y = parentY + offsetY;
  cords.set(name, [x, y]);
  return true;
};

const findInstructByName = (instruct, name) => instruct.startsWith(`${name} `);
const getInstructName = (instruct) => instruct.split(" ")[0];
const getCordNamesByBetween = (instruct) => {
  const [, twoCords] = instruct.split(" is between ");
  return twoCords.split(" and ");
};
const getCordNamesByFrom = (instruct) => {
  const [, cord] = instruct.split(" from ");
  return [cord];
};

const createNewTreeByCord = (name) =>
  new Tree(lines.find((instruct) => findInstructByName(instruct, name)));

class Tree {
  constructor(instruct) {
    this.instruct = instruct;
    this.operation = instruct.includes("is between")
      ? "between"
      : instruct.includes("from")
        ? "from"
        : "at";
    this.name = getInstructName(instruct);
    this.parent = null;
    this.x = null;
    this.y = null;
    this.left = null;
    this.right = null;
  }

  calcChilds() {
    if (this.operation === "at") {
      const [x, y] = parseStrCord(this.instruct.split(" is at ")[1]);
      this.x = x;
      this.y = y;
      return this.recalcParent();
    }

    const [left, right = null] =
      this.operation === "between"
        ? getCordNamesByBetween(this.instruct)
        : getCordNamesByFrom(this.instruct);

    this.left = createNewTreeByCord(left);
    this.left.parent = this;
    if (right) {
      this.right = createNewTreeByCord(right);
      this.right.parent = this;
    }
    this.left.calcChilds();
    this.right?.calcChilds();
    return this;
  }

  hasCords() {
    return this.x !== null && this.y !== null;
  }

  recalcParent() {
    if (!this.hasCords() || !this.parent) {
      return this;
    }

    if (this.parent.hasCords()) {
      this.parent.left = null;
      this.parent.right = null;
      return this.parent.recalcParent();
    }

    const left = this.parent.left;
    const right = this.parent.right;
    if (left === null && right === null) {
      return this;
    }

    if (this.parent.operation === "between" && left.hasCords() && right?.hasCords()) {
      const x = (left.x + right.x) / 2;
      const y = (left.y + right.y) / 2;
      this.parent.x = x;
      this.parent.y = y;
      return this.parent.recalcParent();
    }

    if (this.parent.operation === "from" && this.parent.left.hasCords()) {
      const [, offset] = this.parent.instruct.split(" is ");
      const [offsetX, offsetY] = parseStrCord(offset);
      const x = this.parent.left.x + offsetX;
      const y = this.parent.left.y + offsetY;
      this.parent.x = x;
      this.parent.y = y;
      return this.parent.recalcParent();
    }

    return this;
  }
}

const tree = createNewTreeByCord("SHOVEL");
tree.calcChilds();

console.log("answer: ", tree.x, tree.y);
