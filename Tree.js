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
    if (this.root === null) {
      return (this.root = new Node(value));
    }
    const temp = new Node(value);
    let currentNode = this.root;
    while (currentNode !== null) {
      if (currentNode.value > value && currentNode.leftNode !== null) {
        currentNode = currentNode.leftNode;
      } else if (currentNode.value < value && currentNode.rightNode !== null) {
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
    if (this.root == null) return;
    let queue = [this.root];
    let head = 0;
    while (head < queue.length) {
      let current = queue[head];
      callback(current.value);
      if (current.leftNode !== null) {
        queue.push(current.leftNode);
      }
      if (current.rightNode !== null) {
        queue.push(current.rightNode);
      }
      head++;
    }
  }
  preOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("Expected a callback");
    }
    function traverse(node) {
      if (node == null) return;
      let current = node;
      callback(current.value);

      traverse(current.leftNode);

      traverse(current.rightNode);
    }

    traverse(this.root);
  }
  inOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("Expected a callback");
    }
    function traverse(node) {
      if (node == null) return;
      let current = node;

      traverse(current.leftNode);
      callback(current.value);
      traverse(current.rightNode);
    }

    traverse(this.root);
  }
  postOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("Expected a callback");
    }
    function traverse(node) {
      if (node == null) return;
      let current = node;

      traverse(current.leftNode);

      traverse(current.rightNode);
      callback(current.value);
    }

    traverse(this.root);
  }
  height(value) {
    if (value == null) return 0;
    validateDataInputTypeNumericValue(value);

    let currentNode = this.root;

    while (currentNode != null) {
      if (currentNode.value === value) break;
      currentNode =
        value < currentNode.value
          ? currentNode.leftNode
          : currentNode.rightNode;
    }
    if (currentNode == null) return null;

    return this.#heightOf(currentNode);
  }
  depth(value) {
    validateDataInputTypeNumericValue(value);
    let currentNode = this.root;
    let depth = 0;
    while (currentNode != null) {
      if (currentNode.value === value) return depth;
      currentNode =
        value < currentNode.value
          ? currentNode.leftNode
          : currentNode.rightNode;
      depth++;
    }
    return null;
  }

  #heightOf(node) {
    if (node == null) return -1;

    return (
      1 +
      Math.max(this.#heightOf(node.leftNode), this.#heightOf(node.rightNode))
    );
  }
  #isBalancedFrom(node) {
    if (node == null) return true;

    const balanced =
      Math.abs(
        this.#heightOf(node.leftNode) - this.#heightOf(node.rightNode),
      ) <= 1;

    return (
      balanced &&
      this.#isBalancedFrom(node.leftNode) &&
      this.#isBalancedFrom(node.rightNode)
    );
  }
  isBalanced() {
    return this.#isBalancedFrom(this.root);
  }
}
let tree = new Tree([]);
[50, 30, 70, 20, 80, 10, 90].forEach((v) => tree.insert(v));

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.rightNode, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.value}`);
  prettyPrint(node.leftNode, `${prefix}${isLeft ? "    " : "│   "}`, true);
};
prettyPrint(tree.root);
