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
  getSuccessor(root) {
    let successor = root;
    let successorParent = null;
    if (root.rightNode == null)
      return { successor: null, successorParent: null };
    let currentNode = root.rightNode;
    while (currentNode !== null) {
      successorParent = successor;
      successor = currentNode;
      currentNode = currentNode.leftNode;
    }
    return { successor, successorParent };
  }
  delete(value) {
    let targertsParentNode = null;
    let currentNode = this.root;

    while (currentNode !== null && currentNode.value !== value) {
      targertsParentNode = currentNode;
      currentNode =
        value < currentNode.value
          ? currentNode.leftNode
          : currentNode.rightNode;
    }

    if (currentNode === null) return this.root; // not found
    if (currentNode.leftNode === null || currentNode.rightNode === null) {
      const child = currentNode.leftNode ?? currentNode.rightNode;
      if (targertsParentNode === null) this.root = child;
      else if (targertsParentNode.leftNode === currentNode)
        targertsParentNode.leftNode = child;
      else targertsParentNode.rightNode = child;
      return this.root;
    }
    const { successor, successorParent } = this.getSuccessor(currentNode);
    currentNode.value = successor.value;
    if (successorParent.rightNode === successor) {
      successorParent.rightNode = successor.rightNode;
    } else successorParent.leftNode = successor.rightNode;

    return this.root;
  }
  levelOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("Expected a callback");
    }

    function traverseLevel(nodes) {
      if (nodes.length === 0) return;
      let nextLevel = [];
      for (let node of nodes) {
        callback(node.value);
        if (node.leftNode !== null) {
          nextLevel.push(node.leftNode);
        }
        if (node.rightNode !== null) {
          nextLevel.push(node.rightNode);
        }
        traverseLevel(nextLevel);
      }
    }
    if (this.root !== null) {
      traverseLevel([this.root]);
    }
  }
}
let tree = new Tree([10, 20, 30, 40, 50, 60, 70, 80]);
tree.delete(60);
const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.rightNode, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.value}`);
  prettyPrint(node.leftNode, `${prefix}${isLeft ? "    " : "│   "}`, true);
};
prettyPrint(tree.root);
