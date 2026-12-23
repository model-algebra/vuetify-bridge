<script setup lang="ts">
// The value of a filter by date and time: a date, and a time that may be left out. The native input of both says
// nothing until both are entered, so a date alone would be ignored; here it is the value of the filter, "2026-12-20".
import { computed, ref, watch } from 'vue'
import { VTextField } from 'vuetify/components'
import { fieldLabel, fromInput, isDateAlone, toInput, type FieldLike } from '../schema'

// Attributes (density, variant...) are of both inputs, except the class
defineOptions({ inheritAttrs: false })

const props = defineProps<{
    field: FieldLike
    /** Label of the time. */
    timeLabel: string
}>()
const value = defineModel<unknown>()

const date = ref<string | null>('')
const time = ref<string | null>('')

const entered = computed<unknown>(() => {
    // While a year is typed, it is 0002, 0020, 0202: not yet the date to filter by
    if (!date.value || date.value < '1000') return null
    if (!time.value) return date.value
    const parsed = fromInput(props.field, `${date.value}T${time.value}`)
    return parsed.ok ? parsed.value : null
})

watch(value, current => {
    if ((current ?? null) === entered.value) return
    const text = isDateAlone(current) ? current : String(toInput(props.field, current))
    date.value = text.slice(0, 10)
    // Seconds are shown only when there are some
    time.value = text.slice(11).replace(/^(\d\d:\d\d):00$/, '$1')
}, { immediate: true })
watch(entered, current => { if (current !== (value.value ?? null)) value.value = current })
</script>

<template>
    <div class="model-date-time-filter" :class="$attrs.class" role="group" :aria-label="fieldLabel(field)">
        <VTextField v-bind="{ ...$attrs, class: undefined }" v-model="date" type="date" max="9999-12-31" :label="fieldLabel(field)" />
        <VTextField
            v-bind="{ ...$attrs, class: undefined }"
            v-model="time"
            type="time"
            :label="timeLabel"
            :disabled="!date"
            class="model-date-time-filter-time"
        />
    </div>
</template>

<style scoped>
.model-date-time-filter {
    display: flex;
    gap: 4px;
}
.model-date-time-filter-time {
    flex: 0 0 125px;
}
</style>
