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
export declare function buildTree<V extends TreeValue>(items: readonly TreeItem<V>[]): TreeNode<V>[];
/**
 * The branches to open at first: all of them in a tree of up to `wholeUpTo` items, those above the selected items in
 * a larger one.
 */
export declare function initiallyOpened<V extends TreeValue>(tree: TreeNode<V>[], selected: ReadonlySet<V>, wholeUpTo?: number): V[];
/**
 * The rows to show: the items of the open branches only. While searching (`search` not empty), the items whose titles
 * contain it and the items above them, which are opened; under a found item its items show when it is opened.
 */
export declare function visibleRows<V extends TreeValue>(tree: TreeNode<V>[], opened: ReadonlySet<V>, search?: string): TreeRow<V>[];
/** The item with the value and the items under it: those a record can't be moved under when it is the first one. */
export declare function branchValues<V extends TreeValue>(tree: TreeNode<V>[], value: V): Set<V>;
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
export declare const defaultTreeTexts: TreeTexts;
