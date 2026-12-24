<script setup lang="ts">
// Two inputs for the bounds of a RANGE field, each like the input of a field of their type; empty when both are empty
import { computed } from 'vue'
import { VCol, VInput, VRow } from 'vuetify/components'
import { fieldRules, isEmpty, rangeBound } from '../../schema'
import ModelTextField from './ModelTextField.vue'
import type { FieldControlProps } from './types'

type Bound = 'min' | 'max'
type RangeValue = Record<Bound, unknown>

const props = defineProps<FieldControlProps>()
const value = defineModel<RangeValue | null>()

const BOUNDS: Bound[] = ['min', 'max']
const bounds = computed(() => BOUNDS.map(bound => ({ bound, field: rangeBound(props.field, bound) })))
const rules = computed(() => fieldRules(props.field, props.messages))

function update(bound: Bound, limit: unknown) {
    const range: RangeValue = { min: value.value?.min ?? null, max: value.value?.max ?? null, [bound]: limit }
    value.value = isEmpty(range.min) && isEmpty(range.max) ? null : range
}
</script>

<template>
    <VInput
        :model-value="value"
        :rules="rules"
        :hint="field.description"
        class="model-range-field"
    >
        <VRow dense>
            <VCol v-for="{ bound, field: boundField } in bounds" :key="bound" cols="6">
                <ModelTextField
                    :model-value="value?.[bound] ?? null"
                    :field="boundField"
                    :readonly="readonly"
                    :messages="messages"
                    hide-details="auto"
                    @update:model-value="update(bound, $event)"
                />
            </VCol>
        </VRow>
    </VInput>
</template>
