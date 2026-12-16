import { Tree } from "./Tree";
import { Node } from "./Node";
import { cleanArray } from "./sort";
describe("Node", () => {
  test("initializes with value and null left and right child nodes", () => {
    const node = new Node(10);

    expect(node).toEqual({
      value: 10,
      leftNode: null,
      rightNode: null,
    });
  });

  test("allows linking left and right child nodes", () => {
    const root = new Node(10);
    const left = new Node(5);
    const right = new Node(15);

    root.leftNode = left;
    root.rightNode = right;

    expect(root.leftNode).toBe(left);
    expect(root.rightNode).toBe(right);
  });
});
describe("Tree", () => {
  describe("Building the tree", () => {
    test("with an empty array [] returns null", () => {
      const tree = new Tree([]);
      expect(tree.root).toBeNull();
    });
    test("with 1 value returns 1 node", () => {
      const tree = new Tree([1]);
      expect(tree.root).toEqual({ value: 1, leftNode: null, rightNode: null });
    });
    test("throws type error when initializing with a value that is not a number", () => {
      expect(() => new Tree(["Victor Von Doom", 10])).toThrow(TypeError);
    });
  });
});
describe("Sort", () => {
  test("sorts the given array and cleans it", () => {
    const unsortedArray = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
    expect(cleanArray(unsortedArray)).toEqual([
      1, 3, 4, 5, 7, 8, 9, 23, 67, 324, 6345,
    ]);
  });
  test("sorts given negative values", () => {
    expect(cleanArray([-1, -11, 0, 30, 1000])).toEqual([-11, -1, 0, 30, 1000]);
  });
});
