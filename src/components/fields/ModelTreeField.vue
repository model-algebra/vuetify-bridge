<script setup lang="ts">
// Choice of the record a foreign key refers to when the records form a hierarchy: a field that opens their tree, with
// a search. The records come from the tree of the ReferenceSource the app provides, loaded when the tree is opened.
import { computed, nextTick, ref, shallowRef, watch } from 'vue'
import { VAlert, VCard, VMenu, VProgressLinear, VTextField } from 'vuetify/components'
import TreeRows from '../TreeRows.vue'
import { useEnclosingFormFields } from '../../composables/useFormFields'
import { useReferences } from '../../composables/useReferences'
import { useTree } from '../../composables/useTree'
import { useTreeTexts } from '../../composables/useTreeTexts'
import { branchValues, buildTree, fieldLabel, fieldRules, foreignKeyOf, isRequired, type TreeItem, type TreeValue } from '../../schema'
import type { FieldControlProps } from './types'

// Attributes (density, variant...) are of the field, not of the menu
defineOptions({ inheritAttrs: false })

const props = defineProps<FieldControlProps>()
const value = defineModel<unknown>()

const source = useReferences()
const form = useEnclosingFormFields()
const texts = useTreeTexts()

const key = computed(() => foreignKeyOf(props.field))
const hierarchy = computed(() => key.value !== undefined ? source?.tree?.(key.value) : undefined)
const rules = computed(() => fieldRules(props.field, props.messages))
const required = computed(() => isRequired(props.field))

const loaded = shallowRef<TreeItem[]>([])
const loading = ref(false)
const error = ref<string | null>(null)
const menu = ref(false)
const input = ref<InstanceType<typeof VTextField>>()
const searchInput = ref<InstanceType<typeof VTextField>>()

const isSet = (v: unknown): v is TreeValue => v !== null && v !== undefined && v !== ''

/** The record being edited, when this field names the one above it: it can't go under itself. */
const own = computed(() => {
    if (form === undefined || key.value === undefined || form.model().metadata.name !== key.value.ref) return undefined
    if (hierarchy.value?.parentField !== props.field.name) return undefined
    const id = form.record.value[key.value.field]
    return isSet(id) ? id : undefined
})
const items = computed(() => {
    if (own.value === undefined) return loaded.value
    const under = branchValues(buildTree(loaded.value), own.value)
    return loaded.value.map(item => under.has(item.value) ? { ...item, disabled: true } : item)
})
const selected = computed(() => new Set(isSet(value.value) ? [value.value] : []))
const state = useTree(() => items.value, () => selected.value)
const search = state.search

// The title of the chosen record, before the tree is loaded and when the record is not in it
const found = ref<{ value: unknown, title: string }>()
const title = computed(() => {
    if (!isSet(value.value)) return ''
    const item = loaded.value.find(one => one.value === value.value) ?? (found.value?.value === value.value ? found.value : undefined)
    return item?.title ?? ''
})
watch([value, key], async () => {
    const wanted = value.value
    if (!isSet(wanted) || title.value !== '' || source === undefined || key.value === undefined) return
    const item = await source.get(key.value, wanted).catch(() => undefined)
    if (value.value === wanted) found.value = { value: wanted, title: item?.title ?? `#${wanted}` }
}, { immediate: true })

let loads = 0
async function load() {
    if (hierarchy.value === undefined) return
    const id = ++loads
    loading.value = true
    error.value = null
    try {
        const records = await hierarchy.value.load()
        if (id !== loads) return
        loaded.value = records
        await nextTick()
        state.reveal()
    } catch (e) {
        if (id === loads) error.value = e instanceof Error ? e.message : String(e)
    } finally {
        if (id === loads) loading.value = false
    }
}
// Another model: the records of the one before are not its
watch(() => key.value?.ref, () => { loaded.value = [] })

function open() {
    if (props.readonly || menu.value) return
    search.value = ''
    menu.value = true
    load()
}

function choose(chosen: TreeValue) {
    value.value = chosen
    menu.value = false
    input.value?.focus()
}

function onKey(event: KeyboardEvent) {
    if (!['Enter', ' ', 'ArrowDown'].includes(event.key)) return
    event.preventDefault()
    open()
}
</script>

<template>
    <VTextField
        v-bind="$attrs"
        ref="input"
        :model-value="title"
        :validation-value="value ?? null"
        :label="fieldLabel(field)"
        :hint="field.description"
        :rules="rules"
        readonly
        :clearable="!required && !readonly"
        :append-inner-icon="readonly ? undefined : '$dropdown'"
        role="combobox"
        aria-haspopup="tree"
        :aria-expanded="menu"
        :class="['model-tree-field', { 'model-tree-field-editable': !readonly }]"
        @click:control="open"
        @click:append-inner="open"
        @click:clear="value = null"
        @keydown="onKey"
    />
    <VMenu v-model="menu" :target="input" :open-on-click="false" :close-on-content-click="false" location="bottom start" @after-enter="searchInput?.focus()">
        <VCard min-width="300" max-width="560" max-height="420" class="d-flex flex-column">
            <div class="pa-2 pb-0">
                <VTextField
                    ref="searchInput"
                    v-model="search"
                    :placeholder="texts.search"
                    :aria-label="texts.search"
                    prepend-inner-icon="mdi-magnify"
                    density="compact"
                    variant="outlined"
                    hide-details
                    clearable
                />
            </div>
            <VProgressLinear :active="loading" indeterminate height="2" />
            <div class="overflow-y-auto flex-grow-1">
                <VAlert v-if="error" type="error" variant="tonal" density="compact" class="ma-2">{{ error }}</VAlert>
                <TreeRows single :state="state" :selected="selected" :texts="texts" :empty="!loading && !error" @toggle="choose" />
            </div>
        </VCard>
    </VMenu>
</template>

<style scoped>
.model-tree-field-editable :deep(.v-field),
.model-tree-field-editable :deep(input) {
    cursor: pointer;
}
</style>
