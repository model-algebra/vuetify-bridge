<script setup lang="ts" generic="V extends TreeValue">
// The rows of the open branches of a tree, with a checkbox each, or to choose one of
import { VIcon } from 'vuetify/components'
import type { TreeState } from '../composables/useTree'
import type { TreeTexts, TreeValue } from '../schema'

defineProps<{
    state: TreeState<V>
    selected: ReadonlySet<V>
    texts: TreeTexts
    /** Choose one item by a click on it, instead of checking any of them. */
    single?: boolean
    /** Say that there are no items when there are none: not while they load. */
    empty?: boolean
}>()
const emit = defineEmits<{ toggle: [value: V, on: boolean] }>()
</script>

<template>
    <div v-if="state.tree.value.length > 0" class="tree-select-items py-1" role="tree" :aria-multiselectable="!single">
        <div
            v-for="row in state.rows.value"
            :key="row.node.value"
            class="tree-select-row"
            :class="{ 'tree-select-chosen': single && selected.has(row.node.value), 'tree-select-disabled': row.node.disabled }"
            role="treeitem"
            :aria-level="row.depth + 1"
            :aria-expanded="row.branch ? row.open : undefined"
            :aria-selected="selected.has(row.node.value)"
            :style="{ paddingInlineStart: `${row.depth * 20 + 4}px` }"
        >
            <button
                v-if="row.branch"
                type="button"
                class="tree-select-toggle"
                :aria-label="row.open ? texts.collapse : texts.expand"
                @click="state.toggleOpen(row.node.value)"
            >
                <VIcon :icon="row.open ? 'mdi-menu-down' : 'mdi-menu-right'" size="20" />
            </button>
            <span v-else class="tree-select-toggle" />
            <button
                v-if="single"
                type="button"
                class="tree-select-label"
                :disabled="row.node.disabled"
                @click="emit('toggle', row.node.value, true)"
            >
                <span class="tree-select-title">{{ row.node.title }}</span>
            </button>
            <label v-else class="tree-select-label">
                <input
                    type="checkbox"
                    :checked="selected.has(row.node.value)"
                    :disabled="row.node.disabled"
                    @change="emit('toggle', row.node.value, ($event.target as HTMLInputElement).checked)"
                >
                <span class="tree-select-title">{{ row.node.title }}</span>
            </label>
            <span v-if="row.node.count !== undefined" class="tree-select-count text-medium-emphasis text-caption">{{ row.node.count }}</span>
        </div>
    </div>
    <div v-else-if="empty" class="pa-4 text-medium-emphasis">{{ texts.noItems }}</div>
</template>

<style scoped>
.tree-select-row {
    display: flex;
    align-items: center;
    min-height: 32px;
    padding-inline-end: 12px;
}
.tree-select-row:hover {
    background: rgba(var(--v-theme-on-surface), 0.04);
}
.tree-select-toggle {
    display: inline-flex;
    flex: 0 0 24px;
    justify-content: center;
}
.tree-select-label {
    display: flex;
    flex: 1 1 auto;
    align-items: center;
    gap: 8px;
    min-width: 0;
    cursor: pointer;
}
.tree-select-label input {
    width: 18px;
    height: 18px;
    accent-color: rgb(var(--v-theme-primary));
    cursor: pointer;
}
.tree-select-title {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.tree-select-count {
    margin-inline-start: 8px;
}
button.tree-select-label {
    min-height: 32px;
    text-align: start;
}
.tree-select-chosen {
    background: rgba(var(--v-theme-primary), 0.12);
}
.tree-select-disabled .tree-select-label {
    cursor: default;
    opacity: 0.45;
}
</style>
