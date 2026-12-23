import { computed, ref, shallowRef, watch, type ComputedRef, type Ref } from "vue";
import { buildTree, initiallyOpened, visibleRows, type TreeItem, type TreeNode, type TreeRow, type TreeValue } from "../schema";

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
export function useTree<V extends TreeValue>(items: () => readonly TreeItem<V>[], selected: () => ReadonlySet<V>): TreeState<V> {
    const search = ref<string | null>('');
    const opened = shallowRef(new Set<V>());
    const tree = computed(() => buildTree(items()));

    // Only the first items decide what is open: later ones keep what the user opened
    watch(tree, (now, before) => {
        if (now.length > 0 && !before?.length) opened.value = new Set(initiallyOpened(now, selected()));
    }, { immediate: true });

    return {
        tree,
        rows: computed(() => visibleRows(tree.value, opened.value, search.value ?? '')),
        search,
        toggleOpen(value) {
            const next = new Set(opened.value);
            if (!next.delete(value)) next.add(value);
            opened.value = next;
        },
        reveal() {
            opened.value = new Set([...opened.value, ...initiallyOpened(tree.value, selected(), 0)]);
        },
    };
}
