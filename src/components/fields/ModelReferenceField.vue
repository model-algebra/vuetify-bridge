<script setup lang="ts">
// Choice of the record a foreign key refers to: a combobox of the referenced records, searched as the user types,
// that shows the title of the chosen one. The records come from the ReferenceSource the app provides.
import { computed, onMounted, ref, watch } from 'vue'
import { VAutocomplete } from 'vuetify/components'
import { useReferences, type ReferenceItem } from '../../composables/useReferences'
import { fieldLabel, fieldRules, foreignKeyOf, isRequired } from '../../schema'
import type { FieldControlProps } from './types'

const props = withDefaults(defineProps<FieldControlProps & {
    /** Wait after typing before searching, in milliseconds. */
    debounce?: number
}>(), { debounce: 250 })
const value = defineModel<unknown>()

const source = useReferences()
const key = computed(() => foreignKeyOf(props.field))
const items = ref<ReferenceItem[]>([])
const loading = ref(false)
const rules = computed(() => fieldRules(props.field, props.messages))
const required = computed(() => isRequired(props.field))

const isSet = (v: unknown) => v !== null && v !== undefined && v !== ''
const selected = () => items.value.find(item => item.value === value.value)

// The chosen record stays among the items, so its title is shown whatever the last search found
function withSelected(found: ReferenceItem[]): ReferenceItem[] {
    const current = selected()
    return current !== undefined && !found.some(item => item.value === current.value) ? [current, ...found] : found
}

let searches = 0
async function search(text: string) {
    if (source === undefined || key.value === undefined) return
    const id = ++searches
    loading.value = true
    try {
        const found = await source.search(key.value, text)
        if (id === searches) items.value = withSelected(found)
    } catch {
        // Records one may not list are shown by value
    } finally {
        if (id === searches) loading.value = false
    }
}

async function loadSelected() {
    if (!isSet(value.value) || selected() !== undefined || source === undefined || key.value === undefined) return
    const wanted = value.value
    let item: ReferenceItem | undefined
    try {
        item = await source.get(key.value, wanted)
    } catch {
        item = undefined
    }
    if (value.value === wanted && selected() === undefined)
        items.value = [item ?? { value: wanted, title: `#${String(wanted)}` }, ...items.value]
}

let timer: ReturnType<typeof setTimeout> | undefined
function onSearch(text: string | null) {
    // Vuetify puts the title of the chosen record into the search text: that is not a search
    if (text !== null && text === selected()?.title) return
    clearTimeout(timer)
    timer = setTimeout(() => search(text ?? ''), props.debounce)
}

onMounted(async () => {
    await loadSelected()
    await search('')
})
watch(value, loadSelected)
watch(key, () => search(''))
</script>

<template>
    <VAutocomplete
        v-model="value"
        :items="items"
        :label="fieldLabel(field)"
        :hint="field.description"
        :rules="rules"
        :readonly="readonly"
        :loading="loading"
        :clearable="!required && !readonly"
        no-filter
        @update:search="onSearch"
    />
</template>
