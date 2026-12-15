import { Node } from "./Node.js";
import { mergeSort } from "./sort.js";
export class Tree {
  constructor(root) {
    this.root = this.buildTree(root);
  }
  buildTree(array, start = 0, end = array.length - 1) {
    if (start > end) return null;
    const middle = (start + end) / 2;
    const node = new Node(array[middle]);
    node.leftNode = this.buildTree(array, start, middle - 1);
    node.rightNode = this.buildTree(array, middle + 1, end);
    return node;
  }
}
const tree = new Tree(
  mergeSort([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]),
);
console.log(tree.root);
