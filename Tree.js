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
  #getSuccessor(root) {
    let successor = root;
    let successorParent = null;
    if (root.rightNode == null) return null;
    let currentNode = root.rightNode;
    while (currentNode !== null) {
      successorParent = successor;
      successor = currentNode;
      currentNode = currentNode.leftNode;
    }
    return { successor, successorParent };
  }
  delete(value) {
    let parentNode = null;
    let currentNode = this.root;

    while (currentNode !== null && currentNode.value !== value) {
      parentNode = currentNode;
      currentNode =
        value < currentNode.value
          ? currentNode.leftNode
          : currentNode.rightNode;
    }
    if (currentNode === null) return this.root; // not found

    const child = currentNode.leftNode ?? currentNode.rightNode;

    if (parentNode === null) this.root = child;
    else if (parentNode.leftNode === currentNode) parentNode.leftNode = child;
    else parentNode.rightNode = child;

    return this.root;
  }
}
let tree = new Tree([1, 3, 45, 40, 6, 39]);
tree.delete(40);
const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.rightNode, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.value}`);
  prettyPrint(node.leftNode, `${prefix}${isLeft ? "    " : "│   "}`, true);
};
prettyPrint(tree.root);
