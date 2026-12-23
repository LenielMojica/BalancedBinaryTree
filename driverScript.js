import { Tree } from "./Tree.js";
const TRAVERSALS = [
  "levelOrderForEach",
  "preOrderForEach",
  "postOrderForEach",
  "inOrderForEach",
];
const randomArray = (length, min, max) => {
  return Array.from(
    { length },
    () => Math.floor(Math.random() * (max - min)) + min,
  );
};
const printTraversals = (tree) => {
  for (const traversal of TRAVERSALS) {
    const values = [];
    tree[traversal]((value) => values.push(value));
    console.log(`${traversal}: ${values.join(", ")}`);
  }
};
const printBalance = (tree) =>
  console.log("Is it balanced?", tree.isBalanced() ? "Yes" : "No");
let tree = new Tree(randomArray(10, 0, 100));
printBalance(tree);
printTraversals(tree);
tree.insert(101);
tree.insert(104);

console.log("Debalanced");
printBalance(tree);
tree.rebalance();
console.log("Rebalanced");
printBalance(tree);
printTraversals(tree);
