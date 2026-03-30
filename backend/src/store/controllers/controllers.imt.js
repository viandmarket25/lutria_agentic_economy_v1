import db from '../models/index.js';
const { IMTTree, IMTNode, IMTLeaf, IMTZeroHash } = db;
import { buildPoseidon } from "circomlibjs";
const poseidon = await buildPoseidon();
const F = poseidon.F;
// ==============
const hash = (a, b) => poseidon([a, b]);

const toHexString = (input) => {
    if (input instanceof Uint8Array) {
        return Array.from(input).map(b => b.toString(16).padStart(2, '0')).join('');
    } else if (typeof input === 'string') {
        return input;
    } else if (typeof input === 'bigint') {
        return input.toString(16);
    } else if (typeof input === 'number') {
        return input.toString(16);
    } else if (input && input.toString) {
        return input.toString();
    }
    return '';
};

const serializeHash = (hashValue) => {
    return F.toString(hashValue, 16); // Always return hex without 0x
};

const deserializeHash = (hashInput) => {
    if (hashInput === null || hashInput === undefined) {
        return F.e(0);
    }

    // If it's already a field element
    if (hashInput && typeof hashInput === 'object') {
        // Check if it's a field element by trying to convert to object
        try {
            F.toObject(hashInput);
            return hashInput;
        } catch (e) {
            // Not a field element
        }
    }

    // Convert to string
    let str;
    if (typeof hashInput === 'string') {
        str = hashInput;
    } else if (hashInput instanceof Uint8Array) {
        str = Array.from(hashInput).map(b => b.toString(16).padStart(2, '0')).join('');
    } else if (typeof hashInput === 'bigint') {
        str = hashInput.toString(16);
    } else if (typeof hashInput === 'number') {
        str = hashInput.toString(16);
    } else if (hashInput && hashInput.toString) {
        str = hashInput.toString();
    } else {
        return F.e(0);
    }

    // Remove 0x prefix if present
    if (str.startsWith('0x')) {
        str = str.slice(2);
    }

    try {
        return F.e(BigInt('0x' + str));
    } catch (error) {
        console.error('Error deserializing hash:', str, error);
        return F.e(0);
    }
};



class IMT {
    constructor(tree_id = null) {
        this.tree_id = tree_id;
        this.depth = null;
        this.zeros = null;
        this.root = null;
        this.cache = new Map();
    }


    async initialize(depth, treeName = null) {
        if (depth < 1 || depth > 32) {
            throw new Error('Depth must be between 1 and 32');
        }

        const zeros = [F.e(0)];
        for (let i = 1; i <= depth; i++) {
            zeros[i] = hash(zeros[i - 1], zeros[i - 1]);
        }

        const transaction = await IMTTree.sequelize.transaction({ logging: false });

        try {
            const tree = await IMTTree.create({
                name: treeName,
                depth,
                root: serializeHash(zeros[depth]),
                size: 0
            }, { transaction });

            this.tree_id = tree.id;
            this.name = treeName; // Store the name in the instance
            this.depth = depth;
            this.zeros = zeros;
            this.root = zeros[depth];

            const zeroHashRecords = zeros.map((hashValue, level) => ({
                tree_id: this.tree_id,
                level,
                hash: serializeHash(hashValue)
            }));
            await IMTZeroHash.bulkCreate(zeroHashRecords, { transaction });

            await IMTNode.create({
                tree_id: this.tree_id,
                level: depth,
                index: 0,
                hash: serializeHash(zeros[depth]),
                is_zero_node: true
            }, { transaction });

            await transaction.commit();
            this.cache.set('zeros', zeros);

            return this;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    async load(tree_id) {
        const tree = await IMTTree.findByPk(tree_id);
        if (!tree) throw new Error(`Tree with ID ${tree_id} not found`);

        this.tree_id = tree_id;
        this.name = tree.name; // Store the name in the instance
        this.depth = tree.depth;
        this.root = deserializeHash(tree.root);

        const zeroRecords = await IMTZeroHash.findAll({
            where: { tree_id },
            order: [
                ['level', 'ASC']
            ]
        });
        this.zeros = zeroRecords.map(record => deserializeHash(record.hash));
        this.cache.set('zeros', this.zeros);
        this.cache.set('size', tree.size);

        return this;
    }

    async insert(value, externalTransaction = null) {
        const useExternalTransaction = !!externalTransaction;
        const transaction = externalTransaction || await IMTTree.sequelize.transaction({ logging: false });

        try {
            const tree = await IMTTree.findByPk(this.tree_id, {
                transaction,
                lock: transaction.LOCK.UPDATE
            });

            if (!tree) {
                throw new Error(`Tree ${this.tree_id} not found`);
            }

            const capacity = Math.pow(2, tree.depth);
            if (tree.size >= capacity) {
                throw new Error(`Tree ${this.tree_id} is full (${tree.size}/${capacity} leaves)`);
            }

            const index = tree.size;
            const hashValue = deserializeHash(value); // Convert any input to field element

            await IMTLeaf.create({
                tree_id: this.tree_id,
                index,
                value: serializeHash(hashValue), // Store as hex
                hash: serializeHash(hashValue)
            }, { transaction });

            await IMTNode.create({
                tree_id: this.tree_id,
                level: 0,
                index,
                hash: serializeHash(hashValue)
            }, { transaction });

            await this.updatePath(index, transaction);
            await tree.increment('size', { by: 1, transaction });

            const rootNode = await IMTNode.findOne({
                where: {
                    tree_id: this.tree_id,
                    level: this.depth,
                    index: 0
                },
                transaction
            });

            await tree.update({
                root: rootNode.hash,
                updatedAt: new Date()
            }, { transaction });

            this.root = deserializeHash(rootNode.hash);
            this.cache.set('size', tree.size + 1);

            if (!useExternalTransaction) {
                await transaction.commit();
            }

            return index;
        } catch (error) {
            if (!useExternalTransaction && transaction) {
                await transaction.rollback();
            }
            throw error;
        }
    }


    async updatePath(index, transaction = null) {
        let currentIndex = index;
        const options = transaction ? { transaction } : {};

        for (let level = 0; level < this.depth; level++) {
            const parentIndex = Math.floor(currentIndex / 2);
            const isLeft = currentIndex % 2 === 0;

            const leftSiblingIndex = isLeft ? currentIndex : parentIndex * 2;
            const rightSiblingIndex = isLeft ? parentIndex * 2 + 1 : currentIndex;

            let leftHash;
            const leftNode = await IMTNode.findOne({
                where: {
                    tree_id: this.tree_id,
                    level,
                    index: leftSiblingIndex
                },
                ...options
            });
            leftHash = leftNode ? deserializeHash(leftNode.hash) : this.zeros[level];

            let rightHash;
            const rightNode = await IMTNode.findOne({
                where: {
                    tree_id: this.tree_id,
                    level,
                    index: rightSiblingIndex
                },
                ...options
            });
            rightHash = rightNode ? deserializeHash(rightNode.hash) : this.zeros[level];

            const parentHash = hash(leftHash, rightHash);

            const [parentNode, created] = await IMTNode.findOrCreate({
                where: {
                    tree_id: this.tree_id,
                    level: level + 1,
                    index: parentIndex
                },
                defaults: {
                    hash: serializeHash(parentHash),
                    is_zero_node: false
                },
                ...options
            });

            if (!created) {
                await parentNode.update({
                    hash: serializeHash(parentHash)
                }, { ...options });
            }

            currentIndex = parentIndex;
        }
    }


    async getProof(index) {
        const leaf = await IMTLeaf.findOne({
            where: { tree_id: this.tree_id, index }
        });

        if (!leaf) {
            throw new Error(`Leaf at index ${index} not found in tree ${this.tree_id}`);
        }

        const proof = [];
        const pathIndices = [];
        let currentIndex = index;

        for (let level = 0; level < this.depth; level++) {
            const isLeft = currentIndex % 2 === 0;
            const siblingIndex = isLeft ? currentIndex + 1 : currentIndex - 1;

            const siblingNode = await IMTNode.findOne({
                where: {
                    tree_id: this.tree_id,
                    level,
                    index: siblingIndex
                }
            });

            let sibling;
            if (siblingNode) {
                sibling = deserializeHash(siblingNode.hash); // Field element
            } else {
                sibling = this.zeros[level];
            }

            proof.push(sibling); // Store field element
            pathIndices.push(isLeft ? 0 : 1);

            currentIndex = Math.floor(currentIndex / 2);
        }

        return {
            proof: proof, // Array of field elements
            pathIndices,
            leafHash: leaf.hash, // Hex string from DB
            leafIndex: index,
            rootHash: this.root // Field element
        };
    }

    async indexOf(value) {
        const hashValue = serializeHash(deserializeHash(value)); // Convert to hex string
        const leaf = await IMTLeaf.findOne({
            where: {
                tree_id: this.tree_id,
                hash: hashValue
            }
        });

        return leaf ? leaf.index : -1;
    }


    async getLeaves(limit = 100, offset = 0) {
        return IMTLeaf.findAll({
            where: { tree_id: this.tree_id },
            order: [
                ['index', 'ASC']
            ],
            limit,
            offset
        });
    }

    async getLeafByIndex(index) {
        return IMTLeaf.findOne({
            where: { tree_id: this.tree_id, index }
        });
    }

    async getTreeInfo() {
        const tree = await IMTTree.findByPk(this.tree_id);
        if (!tree) return null;

        const leafCount = await IMTLeaf.count({ where: { tree_id: this.tree_id } });
        const nodeCount = await IMTNode.count({ where: { tree_id: this.tree_id } });

        // Manually calculate capacity and isFull
        const capacity = Math.pow(2, tree.depth);
        const isFull = tree.size >= capacity;

        return {
            ...tree.toJSON(),
            leafCount,
            nodeCount,
            capacity,
            isFull
        };
    }

    async getRootHash() {
        const tree = await IMTTree.findByPk(this.tree_id);
        return tree ? deserializeHash(tree.root) : null;
    }

    async batchInsert(values) {
        const transaction = await IMTTree.sequelize.transaction({ logging: false });

        try {
            const results = [];
            for (const value of values) {
                const index = await this.insert(value, transaction);
                results.push(index);
            }

            await transaction.commit();
            return results;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }


    // Instance method for proof verification
    verifyProof(leaf, proof, pathIndices, root) {
        // Convert all inputs to field elements
        const leafHash = deserializeHash(leaf);
        const rootHash = deserializeHash(root);

        let current = leafHash;

        for (let i = 0; i < proof.length; i++) {
            const sibling = deserializeHash(proof[i]);
            const isRight = pathIndices[i] === 1;

            if (isRight) {
                current = hash(sibling, current);
            } else {
                current = hash(current, sibling);
            }
        }

        return F.eq(current, rootHash);
    }

    // Static method for proof verification
    static verifyProof(leaf, proof, pathIndices, root) {
        const tempIMT = new IMT();
        return tempIMT.verifyProof(leaf, proof, pathIndices, root);
    }

    // Static method to get all trees
    static async getAllTrees(order = [
        ['createdAt', 'DESC']
    ]) {
        try {
            const trees = await IMTTree.findAll({
                attributes: ['id', 'name', 'depth', 'size', 'root', 'createdAt', 'updatedAt'],
                order: order
            });

            // Format the response
            return trees.map(tree => ({
                id: tree.id,
                name: tree.name,
                depth: tree.depth,
                size: tree.size,
                root: tree.root,
                createdAt: tree.createdAt,
                updatedAt: tree.updatedAt
            }));
        } catch (error) {
            console.error('Error getting all trees:', error);
            throw error;
        }
    }

    // Static method to get a single tree by ID
    static async getTreeById(treeId) {
        try {
            const tree = await IMTTree.findByPk(treeId, {
                attributes: ['id', 'name', 'depth', 'size', 'root', 'createdAt', 'updatedAt']
            });

            if (!tree) {
                return null; // Return null if tree doesn't exist
            }

            // Format and return the single tree
            return {
                id: tree.id,
                name: tree.name,
                depth: tree.depth,
                size: tree.size,
                root: tree.root,
                createdAt: tree.createdAt,
                updatedAt: tree.updatedAt
            };
        } catch (error) {
            console.error('Error getting tree by ID:', error);
            throw error;
        }
    }

    // Static method to get a single tree by name
    static async getTreeByName(name) {
        try {
            const tree = await IMTTree.findOne({
                where: { name },
                attributes: ['id', 'name', 'depth', 'size', 'root', 'createdAt', 'updatedAt']
            });

            if (!tree) {
                return null; // Return null if tree doesn't exist
            }

            // Format and return the single tree
            return {
                id: tree.id,
                name: tree.name,
                depth: tree.depth,
                size: tree.size,
                root: tree.root,
                createdAt: tree.createdAt,
                updatedAt: tree.updatedAt
            };
        } catch (error) {
            console.error('Error getting tree by name:', error);
            throw error;
        }
    }

    // Static method to create a new tree
    static async createTree(depth = 20, name = null) {
        try {
            // Validate depth
            if (depth < 1 || depth > 32) {
                throw new Error('Depth must be between 1 and 32');
            }

            // Create a new IMT instance and initialize it
            const imt = new IMT();
            await imt.initialize(depth, name);

            // Return the created tree details
            return {
                id: imt.tree_id,
                name: imt.name,
                depth: imt.depth,
                size: 0, // Initially empty
                root: serializeHash(imt.root),
                createdAt: new Date(),
                updatedAt: new Date()
            };
        } catch (error) {
            console.error('Error creating tree:', error);
            throw error;
        }
    }

    // Static method to load an existing tree by ID
    static async loadTree(treeId) {
        try {
            // Validate that treeId is a number
            const treeIdNum = parseInt(treeId);
            if (isNaN(treeIdNum) || treeIdNum <= 0) {
                throw new Error('Tree ID must be a positive number');
            }

            // Find the tree in the database
            const treeRecord = await IMTTree.findByPk(treeIdNum);
            if (!treeRecord) {
                return null; // Tree doesn't exist
            }

            // Create a new IMT instance and load it
            const imt = new IMT();
            await imt.load(treeIdNum);

            // Return the loaded tree details
            return {
                id: imt.tree_id,
                name: imt.name,
                depth: imt.depth,
                size: imt.getSize(), // Get current size from the loaded tree
                root: serializeHash(imt.root),
                createdAt: treeRecord.createdAt,
                updatedAt: treeRecord.updatedAt
            };
        } catch (error) {
            console.error('Error loading tree:', error);
            throw error;
        }
    }

    // Static method to initialize an existing tree for operations
    static async initializeExistingTree(treeId) {
        try {
            // Validate that treeId is a number
            const treeIdNum = parseInt(treeId);
            if (isNaN(treeIdNum) || treeIdNum <= 0) {
                throw new Error('Tree ID must be a positive number');
            }

            // Find the tree in the database to check if it exists
            const treeRecord = await IMTTree.findByPk(treeIdNum);
            if (!treeRecord) {
                throw new Error(`Tree with ID ${treeIdNum} not found`);
            }

            // Create a new IMT instance and load it (ready for operations)
            const imt = new IMT();
            await imt.load(treeIdNum);

            // Return the IMT instance ready for operations
            return imt;
        } catch (error) {
            console.error('Error initializing existing tree:', error);
            throw error;
        }
    }

    // Static method to load AND initialize an existing tree for operations (keeping it in memory)
    static async loadAndInitializeTree(treeId) {
        try {
            // Validate that treeId is a number
            const treeIdNum = parseInt(treeId);
            if (isNaN(treeIdNum) || treeIdNum <= 0) {
                throw new Error('Tree ID must be a positive number');
            }

            // Check if we already have this tree loaded in cache
            if (this.cache.has(treeIdNum)) {
                return this.cache.get(treeIdNum);
            }

            // Find the tree in the database to check if it exists
            const treeRecord = await IMTTree.findByPk(treeIdNum);
            if (!treeRecord) {
                throw new Error(`Tree with ID ${treeIdNum} not found`);
            }

            // Create a new IMT instance and load it (ready for operations)
            const imt = new IMT();
            await imt.load(treeIdNum);

            // Cache the initialized tree instance
            this.cache.set(treeIdNum, imt);

            // Return the IMT instance ready for operations
            return imt;
        } catch (error) {
            console.error('Error loading and initializing tree:', error);
            throw error;
        }
    }












    computeRootFromPath(leaf, pathElements, pathIndices) {
        let current = F.e(leaf);
        for (let i = 0; i < this.depth; i++) {
            if (pathIndices[i] === 0) {
                current = hash(current, pathElements[i]);
            } else {
                current = hash(pathElements[i], current);
            }
        }
        return current;
    }





    async getInsertionPath() {
        const tree = await IMTTree.findByPk(this.tree_id);
        if (!tree) throw new Error(`Tree ${this.tree_id} not found`);
        const index = tree.size; // The next index where a leaf will be inserted
        const pathElements = [];
        const pathIndices = [];
        let currentIndex = index;
        for (let level = 0; level < this.depth; level++) {
            const isRight = currentIndex % 2 === 1;
            pathIndices.push(isRight ? 1 : 0);
            const siblingIndex = isRight ?
                currentIndex - 1 :
                currentIndex + 1;
            let sibling;
            const siblingNode = await IMTNode.findOne({
                where: {
                    tree_id: this.tree_id,
                    level,
                    index: siblingIndex
                }
            });
            if (siblingNode) {
                sibling = deserializeHash(siblingNode.hash); // Field element
            } else {
                sibling = this.zeros[level];
            }
            pathElements.push(sibling);
            currentIndex = Math.floor(currentIndex / 2);
        }
        return { pathElements, pathIndices };
    }


    getTransferInsertionPath( leaves, zeros, depth ) {
        const index = leaves.length;
        const pathElements = [];
        const pathIndices = [];
        let currentIndex = index;
        let currentLevel = [...leaves];
        for (let level = 0; level < depth; level++) {
            const isRight = currentIndex % 2 === 1;
            pathIndices.push(isRight ? 1 : 0);
            const siblingIndex = isRight
                ? currentIndex - 1
                : currentIndex + 1;
            let sibling;
            if (siblingIndex < currentLevel.length) {
                sibling = currentLevel[siblingIndex];
            } else {
                sibling = zeros[level];
            }

            pathElements.push(sibling);
            // build next level
            const nextLevel = [];
            for (let j = 0; j < currentLevel.length; j += 2) {
                const left = currentLevel[j];
                const right = (j + 1 < currentLevel.length)
                    ? currentLevel[j + 1]
                    : zeros[level];
                nextLevel.push(hash(left, right));
            }
            currentLevel = nextLevel;
            currentIndex = Math.floor(currentIndex / 2);
        }

        return { pathElements, pathIndices };
    }


    async getTransferPath(treeId, recipientLeaf, senderLeaf,) {

        console.log('treeId, recipientLeaf, senderLeaf, ===', treeId, recipientLeaf, senderLeaf,)
        const tree = await IMTTree.findByPk(treeId);
        const oldRoot = tree.root;
        console.log('oldRoot', oldRoot)
        const leavesDB = await IMTLeaf.findAll({
            where: { tree_id: treeId },
            order: [
                ['index', 'ASC']
            ],
            limit: 1000, // 
            offset: 0
        });
        const leaves = leavesDB.map((l)=> F.e('0x' +  l.dataValues.hash ) );
        //console.log('leaves', leaves, leaves.length);
        const recipientIndex = leaves.length;
        const {
            pathElements: recipientPathElements,
            pathIndices: recipientPathIndices
        } = await this.getInsertionPath();
        //console.log( '<<<< recipient ',  recipientPathElements, recipientPathIndices );
        // =============================
        // SENDER OUTPUT (change)
        // simulate tree after recipient insertion
        // =============================
        const tempTree = { ...tree };
        tempTree.leaves = [...leaves, F.e(recipientLeaf)];
        tempTree.zeros = this.zeros;
        // console.log('temp tree',tempTree)
        // console.log('temp tree zeros',tempTree.zeros)


        const senderIndex = tempTree.leaves.length;
        console.log( '\n\ntempTree.leaves, this.zeros, this.depth  >>>>>>>', tempTree.leaves, tempTree.zeros, this.depth )
        const {
            pathElements: senderPathElements,
            pathIndices: senderPathIndices
        } = this.getTransferInsertionPath(  tempTree.leaves, this.zeros, this.depth ) // this.getInsertionPath();

        //console.log( '<<<< sender',  senderPathElements, senderPathIndices );

        const newRoot =
            this.computeRootFromPath(
                senderLeaf,
                senderPathElements,
                senderPathIndices
            );


        // console.log(    oldRoot,
        // newRoot,
        // recipientIndex,
        // recipientPathElements,
        // recipientPathIndices,
        // senderIndex,
        // senderPathElements,
        // senderPathIndices )

        const PATHS = {
            oldRoot,
            newRoot,
            recipientIndex,
            senderIndex,
            recipientPathElements,
            senderPathElements,
            recipientPathIndices,
            senderPathIndices
        }
        console.log('PATHS: ',PATHS)
        return PATHS;
    }











    getSize() {
        return this.cache.get('size') || 0;
    }

    clearCache() {
        this.cache.clear();
    }
}

// Static cache to keep track of loaded/initialized trees
IMT.cache = new Map();

export default IMT;