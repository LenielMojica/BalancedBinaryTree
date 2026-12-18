import { Node } from "./Node.js";
import { cleanArray } from "./sort.js";
import {
  validateDataInputTypeNumericArray,
  validateDataInputTypeNumericValue,
} from "./validateDataInput.js";
export class Tree {
  constructor(root) {
    this.root = this.#buildTree(root);
  }
  #buildTree(array, start = 0, end = null) {
    if (end === null) {
      validateDataInputTypeNumericArray(array);
      if (array.length === 0) return null;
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
  includes(value) {
    validateDataInputTypeNumericValue(value);
    let currentNode = this.root;

    while (currentNode != null) {
      if (currentNode.value === value) return true;
      currentNode =
        value < currentNode.value
          ? currentNode.leftNode
          : currentNode.rightNode;
    }

    return false;
  }
  insert(value) {
    if (this.includes(value)) return;
    if (this.root === null) return new Node(value);
    const temp = new Node(value);
    let currentNode = this.root;
    while (currentNode !== null) {
      if (currentNode.value > value && currentNode.leftNode !== null) {
        currentNode = currentNode.leftNode;
      }
      if (currentNode.value < value && currentNode.rightNode !== null) {
        currentNode = currentNode.rightNode;
      } else {
        break;
      }
    }
    if (currentNode.value > value) {
      currentNode.leftNode = temp;
    } else {
      currentNode.rightNode = temp;
    }

    return this.root;
  }
  delete(value) {
    if (!this.includes(value)) return;
    let currentNode = this.root;
    let parentNode = null;
    while (currentNode !== null) {
      if (currentNode.value === value) {
        if (parentNode.value > value) {
          parentNode.leftNode = null;
          return this.root;
        } else {
          parentNode.rightNode = null;
          return this.root;
        }
      }
      parentNode = currentNode;
      currentNode =
        value < currentNode.value
          ? currentNode.leftNode
          : currentNode.rightNode;
    }
  }
}
let tree = new Tree([1, 3, 45, 7]);

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.rightNode, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.value}`);
  prettyPrint(node.leftNode, `${prefix}${isLeft ? "    " : "│   "}`, true);
};
prettyPrint(tree.root);
