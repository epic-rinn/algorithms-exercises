/*
  AVL Tree
  
  Name you class/function (anything we can call new on) Tree
  
  I would suggest making a Node class as well (it will help _a lot_ with AVL trees) Whereas with BSTs we 
  could get away with most of the logic living in the Tree class, that will be a lot tougher with AVL
  trees dues how the function calls must be recursive in order to get the balancing correct.
  
  Tree must a method called add that takes a value and adds it to the tree and then correctly balances the
  tree. There is only one correct structure for any given order of adding numbers and the unit tests enforce
  that structure.
  
  If you have any questions conceptually about balancing the tree, refer to the class website.
  
  Make sure you are calling the properties
  of the Nodes as follows:
  value - integer - the value being store in the tree
  left  - Node    - the subtree containing Node's with values less than the current Node's value
  right - Node    - the subtree containing Node's with values greater than the current Node's value

*/

class Tree {
  constructor() {
    this.root = null;
  }

  add(value) {
    this.root = this.#insert(this.root, value);
  }

  logObj() {
    console.log(this.root.serialize());
  }

  #rotateLeft(node) {
    const r = node.right;
    const rl = r.left;

    r.left = node;
    node.right = rl;

    this.#updateHeight(node);
    this.#updateHeight(r);

    return r;
  }

  #rotateRight(node) {
    const l = node.left;
    const lr = l.right;

    l.right = node;
    node.left = lr;

    this.#updateHeight(node);
    this.#updateHeight(l);

    return l;
  }

  #balance(node) {
    const bf = this.#getBalanceFactor(node);

    // LL case
    if (bf > 1 && this.#getBalanceFactor(node.left) >= 0) {
      return this.#rotateRight(node);
    }

    // LR case
    if (bf > 1 && this.#getBalanceFactor(node.left) < 0) {
      node.left = this.#rotateLeft(node.left);
      return this.#rotateRight(node);
    }

    // RR case
    if (bf < -1 && this.#getBalanceFactor(node.right) <= 0) {
      return this.#rotateLeft(node);
    }

    // RL case
    if (bf < -1 && this.#getBalanceFactor(node.right) > 0) {
      node.right = this.#rotateRight(node.right);
      return this.#rotateLeft(node);
    }

    return node;
  }

  #insert(node, value) {
    if (!node) return new Node(value);

    if (node.value > value) node.left = this.#insert(node.left, value);
    else if (node.value < value) node.right = this.#insert(node.right, value);
    else return node;

    this.#updateHeight(node);
    return this.#balance(node);
  }

  #getBalanceFactor(node) {
    return this.#getHeight(node.left) - this.#getHeight(node.right);
  }

  #getHeight(node) {
    return node ? node.height : 0;
  }

  #updateHeight(node) {
    node.height =
      Math.max(this.#getHeight(node.left), this.#getHeight(node.right)) + 1;
  }

  toObject() {
    return this.root;
  }
}

class Node {
  constructor(value) {
    this.value = value;
    this.left = this.right = null;
    this.height = 1; // leaf height
  }

  serialize() {
    return JSON.stringify({
      value: this.value,
      left: this.left?.serialize(),
      right: this.right?.serialize(),
    });
  }
}

// unit tests
// do not modify the below code
describe("AVL Tree", function () {
  test("creates a correct tree", () => {
    const nums = [3, 7, 4, 6, 5, 1, 10, 2, 9, 8];
    const tree = new Tree();
    nums.map((num) => {
      tree.add(num);
    });
    const objs = tree.toObject();
    tree.logObj();

    expect(objs.value).toEqual(4);

    expect(objs.left.value).toEqual(2);

    expect(objs.left.left.value).toEqual(1);
    expect(objs.left.left.left).toBeNull();
    expect(objs.left.left.right).toBeNull();

    expect(objs.left.right.value).toEqual(3);
    expect(objs.left.right.left).toBeNull();
    expect(objs.left.right.right).toBeNull();

    expect(objs.right.value).toEqual(7);

    expect(objs.right.left.value).toEqual(6);
    expect(objs.right.left.right).toBeNull();

    expect(objs.right.left.left.value).toEqual(5);
    expect(objs.right.left.left.left).toBeNull();
    expect(objs.right.left.left.right).toBeNull();

    expect(objs.right.right.value).toEqual(9);

    expect(objs.right.right.left.value).toEqual(8);
    expect(objs.right.right.left.left).toBeNull();
    expect(objs.right.right.left.right).toBeNull();

    expect(objs.right.right.right.value).toEqual(10);
    expect(objs.right.right.right.left).toBeNull();
    expect(objs.right.right.right.right).toBeNull();
  });
});
