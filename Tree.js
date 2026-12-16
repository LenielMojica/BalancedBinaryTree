import { Node } from "./Node.js";
import { cleanArray } from "./sort.js";
export class Tree {
  constructor(root) {
    this.root = this.#buildTree(root);
  }
  #buildTree(array, start = 0, end = null) {
    if (end === null) {
      if (!Array.isArray(array)) {
        throw new TypeError("Expected an array of numbers");
      }
      for (const element of array) {
        if (typeof element !== "number" || Number.isNaN(element)) {
          throw new TypeError(
            `Expected all array elements to be valid numbers, received ${typeof element}`,
          );
        }
      }
    }

    const sorted = end === null ? cleanArray(array) : array;
    if (end === null) end = sorted.length - 1;
    if (start > end) return null;

    const middle = Math.floor((start + end) / 2);
    const node = new Node(sorted[middle]);
    node.leftNode = this.#buildTree(sorted, start, middle - 1);
    node.rightNode = this.#buildTree(sorted, middle + 1, end);
    return node;
  }
}

/*const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.rightNode, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.value}`);
  prettyPrint(node.leftNode, `${prefix}${isLeft ? "    " : "│   "}`, true);
};
prettyPrint(tree.root);
*/
