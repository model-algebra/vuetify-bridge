<script setup lang="ts" generic="V extends TreeValue">
// A button with a menu, in which any items of a tree are selected. Its rows are plain elements, and only those of open
// branches are made: VTreeview is too slow for trees of hundreds of items.
import { computed, mergeProps, ref, shallowRef, watch } from 'vue'
import {
    VAlert, VBtn, VCard, VCheckbox, VDivider, VIcon, VList, VListItem, VListSubheader, VMenu, VProgressLinear, VTextField,
} from 'vuetify/components'
import {
    buildTree, defaultTreeTexts, initiallyOpened, visibleRows, type TreeItem, type TreeTexts, type TreeValue,
} from '../schema'

// Attributes (prepend-icon, class...) are of the button
defineOptions({ inheritAttrs: false })

const props = defineProps<{
    /** The items in a flat list, each with the value of its parent. */
    items: readonly TreeItem<V>[]
    /** The text of the button while nothing is selected; the number of the selected items is added to it. */
    label: string
    /** Titles of selected values that may be missing in `items`. */
    titles?: ReadonlyMap<V, string>
    loading?: boolean
    /** A message shown above the tree, e.g. why the items could not be loaded. */
    error?: string | null
    /** Overrides of the texts, e.g. in another language. */
    texts?: Partial<TreeTexts>
}>()

const selected = defineModel<V[]>({ required: true })
/** Whether the menu is open, e.g. to load the items when it opens. */
const menu = defineModel<boolean>('open', { default: false })

const search = ref<string | null>('')
const opened = shallowRef(new Set<V>())

const texts = computed<TreeTexts>(() => ({ ...defaultTreeTexts, ...props.texts }))
const tree = computed(() => buildTree(props.items))
const rows = computed(() => visibleRows(tree.value, opened.value, search.value ?? ''))
const selectedSet = computed(() => new Set(selected.value))
const listed = computed(() => new Map(props.items.map(item => [item.value, item.title])))

/** Selected values that are not among the items: listed apart, so they can still be cleared. */
const absent = computed(() => selected.value.filter(value => !listed.value.has(value)))

const titleOf = (value: V) => listed.value.get(value) ?? props.titles?.get(value)

const buttonText = computed(() => {
    const values = selected.value
    if (values.length === 0) return props.label
    return (values.length === 1 ? titleOf(values[0]) : undefined) ?? `${props.label}: ${values.length}`
})

// Only the first items decide what is open: later ones keep what the user opened
watch(tree, (now, before) => {
    if (now.length > 0 && !before?.length) opened.value = new Set(initiallyOpened(now, selectedSet.value))
}, { immediate: true })

function toggleOpen(value: V) {
    const next = new Set(opened.value)
    if (!next.delete(value)) next.add(value)
    opened.value = next
}

function toggleSelected(value: V, on: boolean) {
    const next = selected.value.filter(other => other !== value)
    if (on) next.push(value)
    selected.value = next
}
</script>

<template>
    <v-menu v-model="menu" :close-on-content-click="false">
        <template #activator="{ props: activator }">
            <v-btn
                append-icon="mdi-menu-down"
                variant="outlined"
                density="compact"
                height="40"
                v-bind="mergeProps(activator, $attrs)"
                class="tree-select"
            >
                {{ buttonText }}
            </v-btn>
        </template>
        <v-card width="400" max-height="520" class="d-flex flex-column">
            <div class="pa-2 pb-0">
                <v-text-field
                    v-model="search"
                    :placeholder="texts.search"
                    prepend-inner-icon="mdi-magnify"
                    density="compact"
                    variant="outlined"
                    hide-details
                    clearable
                />
            </div>
            <v-progress-linear :active="loading" indeterminate height="2" />
            <div class="overflow-y-auto flex-grow-1">
                <v-alert v-if="error" type="error" variant="tonal" density="compact" class="ma-2">{{ error }}</v-alert>
                <v-list v-if="absent.length > 0" density="compact" class="py-0">
                    <v-list-subheader>{{ texts.selectedNotListed }}</v-list-subheader>
                    <v-list-item v-for="value in absent" :key="value" density="compact">
                        <v-checkbox
                            :model-value="true"
                            :label="titleOf(value) ?? `#${value}`"
                            density="compact"
                            hide-details
                            @update:model-value="toggleSelected(value, false)"
                        />
                    </v-list-item>
                    <v-divider />
                </v-list>
                <div v-if="tree.length > 0" class="tree-select-items py-1" role="tree">
                    <div
                        v-for="row in rows"
                        :key="row.node.value"
                        class="tree-select-row"
                        role="treeitem"
                        :aria-expanded="row.branch ? row.open : undefined"
                        :style="{ paddingInlineStart: `${row.depth * 20 + 4}px` }"
                    >
                        <button
                            v-if="row.branch"
                            type="button"
                            class="tree-select-toggle"
                            :aria-label="row.open ? texts.collapse : texts.expand"
                            @click="toggleOpen(row.node.value)"
                        >
                            <v-icon :icon="row.open ? 'mdi-menu-down' : 'mdi-menu-right'" size="20" />
                        </button>
                        <span v-else class="tree-select-toggle" />
                        <label class="tree-select-label">
                            <input
                                type="checkbox"
                                :checked="selectedSet.has(row.node.value)"
                                @change="toggleSelected(row.node.value, ($event.target as HTMLInputElement).checked)"
                            >
                            <span class="tree-select-title">{{ row.node.title }}</span>
                        </label>
                        <span v-if="row.node.count !== undefined" class="tree-select-count text-medium-emphasis text-caption">{{ row.node.count }}</span>
                    </div>
                </div>
                <div v-else-if="!loading && !error" class="pa-4 text-medium-emphasis">{{ texts.noItems }}</div>
            </div>
            <template v-if="selected.length > 0">
                <v-divider />
                <div class="d-flex justify-end pa-1">
                    <v-btn variant="text" size="small" @click="selected = []">{{ texts.clear }}</v-btn>
                </div>
            </template>
        </v-card>
    </v-menu>
</template>

<style scoped>
.tree-select {
    min-width: 160px;
    max-width: 320px;
}
.tree-select :deep(.v-btn__content) {
    overflow: hidden;
    text-overflow: ellipsis;
}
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
</style>
