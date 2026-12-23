import { type ComputedRef, type Ref } from "vue";
import { type TreeItem, type TreeNode, type TreeRow, type TreeValue } from "../schema";
/** A tree being shown: its rows, what is searched and which branches are open. */
export interface TreeState<V extends TreeValue = TreeValue> {
    tree: ComputedRef<TreeNode<V>[]>;
    rows: ComputedRef<TreeRow<V>[]>;
    search: Ref<string | null>;
    toggleOpen(value: V): void;
    /** Opens the branches above the selected items too. */
    reveal(): void;
}
/** The tree of the items. Kept by the owner of a menu, so that what is open stays so when the menu closes. */
export declare function useTree<V extends TreeValue>(items: () => readonly TreeItem<V>[], selected: () => ReadonlySet<V>): TreeState<V>;
