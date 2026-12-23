/*
 * Trees of items given as a list, each item naming its parent, and the rows of a tree to show. Only the rows of open
 * branches are made, so a tree of hundreds of items is shown at once.
 */

/** Values identifying the items of a tree. */
export type TreeValue = string | number;

/** An item of a tree as it is given: in a flat list, with the value of the item above it. */
export interface TreeItem<V extends TreeValue = TreeValue> {
    value: V;
    title: string;
    /** The value of the item above; an item without one, or whose parent is not listed, is a root. */
    parent?: V | null;
    /** A number shown at the end of the row, e.g. of the records of the item. */
    count?: number;
    /** Shown, but can't be chosen. */
    disabled?: boolean;
}

/** An item with the items under it; leaves have no children. */
export interface TreeNode<V extends TreeValue = TreeValue> extends TreeItem<V> {
    children?: TreeNode<V>[];
}

/** A row of a tree as shown: the item, how deep it is, and whether it has items under it and they are shown. */
export interface TreeRow<V extends TreeValue = TreeValue> {
    node: TreeNode<V>;
    depth: number;
    branch: boolean;
    open: boolean;
}

/**
 * The tree of the items: an item whose parent is not among them is a root. Children keep the order of the list; a
 * loop in the hierarchy is cut where it would come back.
 */
export function buildTree<V extends TreeValue>(items: readonly TreeItem<V>[]): TreeNode<V>[] {
    const nodes = new Map<V, TreeNode<V>>(items.map(item => [item.value, { ...item }]));
    const parentOf = (node: TreeNode<V>) => (node.parent === undefined || node.parent === null ? undefined : nodes.get(node.parent));
    // Whether going up from `from` comes to `value`
    const reaches = (from: TreeNode<V>, value: V): boolean => {
        const seen = new Set<V>();
        for (let n: TreeNode<V> | undefined = from; n !== undefined && !seen.has(n.value); n = parentOf(n)) {
            if (n.value === value) return true;
            seen.add(n.value);
        }
        return false;
    };
    const roots: TreeNode<V>[] = [];
    for (const node of nodes.values()) {
        const parent = parentOf(node);
        if (parent === undefined || reaches(parent, node.value)) roots.push(node);
        else (parent.children ??= []).push(node);
    }
    return roots;
}

/**
 * The branches to open at first: all of them in a tree of up to `wholeUpTo` items, those above the selected items in
 * a larger one.
 */
export function initiallyOpened<V extends TreeValue>(tree: TreeNode<V>[], selected: ReadonlySet<V>, wholeUpTo = 40): V[] {
    const all: V[] = [];
    const toSelected: V[] = [];
    let size = 0;
    // Whether the node or an item under it is selected
    const walk = (node: TreeNode<V>): boolean => {
        size++;
        let below = false;
        for (const child of node.children ?? []) below = walk(child) || below;
        if (node.children) {
            all.push(node.value);
            if (below) toSelected.push(node.value);
        }
        return below || selected.has(node.value);
    };
    tree.forEach(walk);
    return size <= wholeUpTo ? all : toSelected;
}

/**
 * The rows to show: the items of the open branches only. While searching (`search` not empty), the items whose titles
 * contain it and the items above them, which are opened; under a found item its items show when it is opened.
 */
export function visibleRows<V extends TreeValue>(tree: TreeNode<V>[], opened: ReadonlySet<V>, search = ''): TreeRow<V>[] {
    const text = search.trim().toLocaleLowerCase();
    const rows: TreeRow<V>[] = [];
    // Whether the node or an item under it is found
    const found = new Map<V, boolean>();
    const finds = (node: TreeNode<V>): boolean => {
        let hit = node.title.toLocaleLowerCase().includes(text);
        for (const child of node.children ?? []) hit = finds(child) || hit;
        found.set(node.value, hit);
        return hit;
    };
    if (text) tree.forEach(finds);
    const walk = (node: TreeNode<V>, depth: number, underFound: boolean) => {
        const self = text !== '' && node.title.toLocaleLowerCase().includes(text);
        if (text && !underFound && !found.get(node.value)) return;
        const branch = node.children !== undefined;
        // While searching, a branch with something found under it is open; the items under a found one as the user
        // opens them
        const hitBelow = text !== '' && !underFound && (node.children ?? []).some(child => found.get(child.value));
        const open = branch && (hitBelow || opened.has(node.value));
        rows.push({ node, depth, branch, open });
        // A found item opened by the user shows all its items; opened for what is found under it, only that
        if (open) for (const child of node.children!) walk(child, depth + 1, underFound || (self && opened.has(node.value)));
    };
    for (const node of tree) walk(node, 0, false);
    return rows;
}

/** The item with the value and the items under it: those a record can't be moved under when it is the first one. */
export function branchValues<V extends TreeValue>(tree: TreeNode<V>[], value: V): Set<V> {
    const values = new Set<V>();
    const walk = (nodes: TreeNode<V>[], inside: boolean) => {
        for (const node of nodes) {
            const own = inside || node.value === value;
            if (own) values.add(node.value);
            walk(node.children ?? [], own);
        }
    };
    walk(tree, false);
    return values;
}

/** Texts of a tree select. */
export interface TreeTexts {
    search: string;
    /** Shown instead of the tree when there are no items. */
    noItems: string;
    /** The heading of the selected values that are not among the items. */
    selectedNotListed: string;
    clear: string;
    expand: string;
    collapse: string;
}

export const defaultTreeTexts: TreeTexts = {
    search: 'Search',
    noItems: 'No items',
    selectedNotListed: 'Selected, not listed',
    clear: 'Clear',
    expand: 'Expand',
    collapse: 'Collapse',
};
