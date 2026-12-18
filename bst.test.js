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
  let tree = null;
  beforeEach(() => {
    tree = new Tree([1, 3, 45, 7]);
  });
  test("includes returns true when finds given value ", () => {
    expect(tree.includes(7)).toBeTruthy();
  });
  test("includes returns false when it doesn't find a value", () => {
    expect(tree.includes(100)).toBeFalsy();
  });
  test("inserts given value", () => {
    tree.insert(32);
    expect(tree.includes(32)).toBeTruthy();
  });
  test("if the value is not a valid type throws a type error", () => {
    expect(() => tree.insert("32")).toThrow(TypeError);
  });
  test("if the value is already in it doesn't do nothing", () => {
    expect(tree.insert(3)).toBe(undefined);
  });
  test("deletes leaf node", () => {
    expect(tree.delete(1)).toEqual({
      value: 3,
      leftNode: null,
      rightNode: {
        value: 7,
        leftNode: null,
        rightNode: { value: 45, leftNode: null, rightNode: null },
      },
    });
  });
  test("deletes node with a child", () => {
    expect(tree.delete(7)).toEqual({
      value: 3,
      leftNode: {
        value: 1,
        leftNode: null,
        rightNode: null,
      },
      rightNode: {
        value: 45,
        leftNode: null,
        rightNode: null,
      },
    });
  });
  test("deletes node with more than 1 child", () => {
    tree = [1, 3, 45, 40, 6, 39];
    // In-order-successor result
    expect(tree.delete(40)).toEqual({
      value: 6,
      leftNode: {
        value: 3,
        leftNode: null,
        rightNode: null,
      },
      rightNode: {
        value: 45,
        leftNode: { value: 39, leftNode: null, rightNode: null },
        rightNode: null,
      },
    });
  });
  describe("Empty tree", () => {
    const emptyTree = new Tree([]);
    test("if the tree is empty returns just a node with the new value", () => {
      expect(emptyTree.insert(3)).toEqual({
        value: 3,
        leftNode: null,
        rightNode: null,
      });
    });
  });
  test("throws an error when  method is given a Nan value", () => {
    expect(() => tree.includes("100")).toThrow(TypeError);
  });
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
