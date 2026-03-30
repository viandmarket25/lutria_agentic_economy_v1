import crypto from "crypto";

function hash(left, right) {
  return crypto
    .createHash("sha256")
    .update(Buffer.concat([left, right]))
    .digest();
}

function hashLeaf(data) {
  return crypto
    .createHash("sha256")
    .update(data)
    .digest();
}

export class IMT {
  constructor(depth = 20) {
    this.depth = depth;
    this.nextIndex = 0;

    // zero hashes
    this.zeros = [];
    this.zeros[0] = Buffer.alloc(32, 0);

    for (let i = 1; i <= depth; i++) {
      this.zeros[i] = hash(this.zeros[i - 1], this.zeros[i - 1]);
    }

    // filled subtrees
    this.filledSubtrees = Array(depth).fill(null);

    this.root = this.zeros[depth];
  }

  insert(leaf) {
    let index = this.nextIndex;
    let currentHash = hashLeaf(Buffer.from(leaf));

    for (let level = 0; level < this.depth; level++) {
      if (index % 2 === 0) {
        // left node
        this.filledSubtrees[level] = currentHash;
        currentHash = hash(currentHash, this.zeros[level]);
      } else {
        // right node
        currentHash = hash(this.filledSubtrees[level], currentHash);
      }
      index = Math.floor(index / 2);
    }

    this.root = currentHash;
    this.nextIndex += 1;

    return this.root;
  }

  getRoot() {
    return this.root;
  }
}