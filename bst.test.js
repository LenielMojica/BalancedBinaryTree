import { Tree } from "./Tree";
import { Node } from "./Node";
import { cleanArray } from "./sort";

const leaf = (value) => ({ value, leftNode: null, rightNode: null });

const BIG_TREE_VALUES = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

describe("Node", () => {
  test("initializes with value and null left and right child nodes", () => {
    expect(new Node(10)).toEqual(leaf(10));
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

describe("cleanArray", () => {
  test("sorts the given array and removes duplicates", () => {
    const unsortedArray = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
    expect(cleanArray(unsortedArray)).toEqual([
      1, 3, 4, 5, 7, 8, 9, 23, 67, 324, 6345,
    ]);
  });

  test("sorts negative values", () => {
    expect(cleanArray([-1, -11, 0, 30, 1000])).toEqual([-11, -1, 0, 30, 1000]);
  });
});

describe("Tree", () => {
  let tree = null;
  beforeEach(() => {
    tree = new Tree([1, 3, 45, 7]);
  });

  describe("building the tree", () => {
    test("with an empty array, the root is null", () => {
      expect(new Tree([]).root).toBeNull();
    });

    test("with 1 value, the root is a single node", () => {
      expect(new Tree([1]).root).toEqual(leaf(1));
    });

    test("throws a TypeError when a value is not a number", () => {
      expect(() => new Tree(["Victor Von Doom", 10])).toThrow(TypeError);
    });
  });
  describe.each([
    ["height", 2],
    ["depth", 1],
  ])("%s of the root", (method, expected) => {
    beforeEach(() => {
      tree = new Tree(BIG_TREE_VALUES);
    });
    test(`is ${expected}`, () => {
      expect(tree[method](80)).toBe(expected);
    });
    test(`returns null when the value is not in the tree`, () => {
      expect(tree[method](90000)).toBe(null);
    });
  });
  describe("balance", () => {
    test("returns true when the height difference between each node is no more than 1", () => {
      expect(tree.isBalanced()).toBe(true);
    });
  });
  describe("includes", () => {
    test("returns true when it finds the value", () => {
      expect(tree.includes(7)).toBe(true);
    });

    test("returns false when it doesn't find the value", () => {
      expect(tree.includes(100)).toBe(false);
    });

    test("throws a TypeError when the value is not a number", () => {
      expect(() => tree.includes("100")).toThrow(TypeError);
    });
  });

  describe("insert", () => {
    test("inserts the given value", () => {
      tree.insert(32);
      expect(tree.includes(32)).toBe(true);
    });

    test("throws a TypeError when the value is not a number", () => {
      expect(() => tree.insert("32")).toThrow(TypeError);
    });

    test("does nothing when the value is already in the tree", () => {
      const before = new Tree([1, 3, 45, 7]).root;
      expect(tree.insert(3)).toBeUndefined();
      expect(tree.root).toEqual(before);
    });

    test("on an empty tree, returns a single node with the new value", () => {
      const emptyTree = new Tree([]);
      expect(emptyTree.insert(3)).toEqual(leaf(3));
    });
  });

  describe("delete", () => {
    describe("leaf and one child", () => {
      test("deletes a leaf node", () => {
        expect(tree.delete(1)).toEqual({
          value: 3,
          leftNode: null,
          rightNode: { value: 7, leftNode: null, rightNode: leaf(45) },
        });
      });

      test("deletes a node with one child (child moves up)", () => {
        expect(tree.delete(7)).toEqual({
          value: 3,
          leftNode: leaf(1),
          rightNode: leaf(45),
        });
      });
    });

    describe("root", () => {
      test("deletes the root when it has no children", () => {
        tree = new Tree([5]);
        expect(tree.delete(5)).toBeNull();
        expect(tree.root).toBeNull();
      });

      test("deletes the root when it has one child", () => {
        tree = new Tree([1, 5]);
        expect(tree.delete(1)).toEqual(leaf(5));
      });
    });

    describe("two children (in-order successor)", () => {
      test("successor is the target's direct right child", () => {
        tree = new Tree([1, 3, 45, 40, 6, 39]);
        expect(tree.delete(40)).toEqual({
          value: 6,
          leftNode: { value: 1, leftNode: null, rightNode: leaf(3) },
          rightNode: { value: 45, leftNode: leaf(39), rightNode: null },
        });
      });

      test("successor is deeper than the target's direct child", () => {
        tree = new Tree([1, 3, 45, 40, 6, 39]);
        expect(tree.delete(6)).toEqual({
          value: 39,
          leftNode: { value: 1, leftNode: null, rightNode: leaf(3) },
          rightNode: { value: 40, leftNode: null, rightNode: leaf(45) },
        });
      });

      test("successor is the direct right child and has a right child", () => {
        tree = new Tree([10, 20, 30, 40, 50, 60, 70, 80]);
        expect(tree.delete(60)).toEqual({
          value: 40,
          leftNode: { value: 20, leftNode: leaf(10), rightNode: leaf(30) },
          rightNode: { value: 70, leftNode: leaf(50), rightNode: leaf(80) },
        });
      });

      test("successor is deeper and has a right child", () => {
        tree = new Tree(BIG_TREE_VALUES);
        expect(tree.delete(50)).toEqual({
          value: 60,
          leftNode: {
            value: 20,
            leftNode: leaf(10),
            rightNode: { value: 30, leftNode: null, rightNode: leaf(40) },
          },
          rightNode: {
            value: 80,
            leftNode: leaf(70),
            rightNode: { value: 90, leftNode: null, rightNode: leaf(100) },
          },
        });
      });
    });

    describe("value not found", () => {
      test("returns the unchanged tree", () => {
        tree = new Tree([5]);
        expect(tree.delete(1)).toEqual(leaf(5));
      });
    });
  });

  describe("traversals", () => {
    // Tests that are the same for every traversal method
    describe.each([
      "levelOrderForEach",
      "preOrderForEach",
      "inOrderForEach",
      "postOrderForEach",
    ])("%s", (method) => {
      test("throws when the callback is not a function", () => {
        expect(() => tree[method]("Not a function")).toThrow(
          "Expected a callback",
        );
      });

      test("throws when no callback is given", () => {
        expect(() => tree[method]()).toThrow("Expected a callback");
      });

      test("calls the callback once per node", () => {
        const callback = jest.fn();
        tree[method](callback);
        expect(callback).toHaveBeenCalledTimes(4);
      });

      test("never calls the callback on an empty tree", () => {
        const callback = jest.fn();
        new Tree([])[method](callback);
        expect(callback).not.toHaveBeenCalled();
      });
    });

    // Order tests use the big tree, where every traversal gives a different order
    describe("visit order", () => {
      let visited;
      beforeEach(() => {
        tree = new Tree(BIG_TREE_VALUES);
        visited = [];
      });

      test("levelOrderForEach visits nodes by level, left to right", () => {
        tree.levelOrderForEach((node) => visited.push(node));
        expect(visited).toEqual([50, 20, 80, 10, 30, 60, 90, 40, 70, 100]);
      });

      test("preOrderForEach visits node, then left subtree, then right subtree", () => {
        tree.preOrderForEach((node) => visited.push(node));
        expect(visited).toEqual([50, 20, 10, 30, 40, 80, 60, 70, 90, 100]);
      });

      test("inOrderForEach visits nodes in ascending order", () => {
        tree.inOrderForEach((node) => visited.push(node));
        expect(visited).toEqual(BIG_TREE_VALUES);
      });
      test("postOrderForEach visits left subtree, then right, then the root", () => {
        tree.postOrderForEach((node) => visited.push(node));
        expect(visited).toEqual([10, 40, 30, 20, 70, 60, 100, 90, 80, 50]);
      });
    });
  });
});
