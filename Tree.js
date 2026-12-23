import { assertCallback } from "./assertCallback.js";
import { Node } from "./Node.js";
import { cleanArray } from "./sort.js";
import {
  validateDataInputTypeNumericArray,
  validateDataInputTypeNumericValue,
} from "./validateDataInput.js";
export class Tree {
  constructor(root) {
    validateDataInputTypeNumericArray(root);
    this.root = this.#buildTree(cleanArray(root));
  }
  #buildTree(sorted, start = 0, end = sorted.length - 1) {
    if (start > end) return null;

    const middle = Math.floor((start + end) / 2);
    const node = new Node(sorted[middle]);
    node.leftNode = this.#buildTree(sorted, start, middle - 1);
    node.rightNode = this.#buildTree(sorted, middle + 1, end);
    return node;
  }
  #find(value) {
    let node = this.root;
    let parent = null;
    let depth = 0;
    while (node !== null && node.value !== value) {
      parent = node;
      node = value < node.value ? node.leftNode : node.rightNode;
      depth++;
    }
    return { node, parent, depth };
  }
  includes(value) {
    validateDataInputTypeNumericValue(value);
    return this.#find(value).node !== null;
  }
  insert(value) {
    validateDataInputTypeNumericValue(value);
    const { node, parent } = this.#find(value);
    if (node !== null) return;

    const newNode = new Node(value);
    if (parent === null) this.root = newNode;
    else if (value < parent.value) parent.leftNode = newNode;
    else parent.rightNode = newNode;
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
    assertCallback(callback);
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
    assertCallback(callback);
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
    assertCallback(callback);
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
    assertCallback(callback);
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
    const { node } = this.#find(value);
    return node === null ? null : this.#heightOf(node);
  }
  depth(value) {
    validateDataInputTypeNumericValue(value);
    const { node, depth } = this.#find(value);

    return node == null ? null : depth;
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
  rebalance() {
    let sorted = [];
    this.inOrderForEach((value) => sorted.push(value));
    this.root = this.#buildTree(sorted);
    return this.root;
  }
}
