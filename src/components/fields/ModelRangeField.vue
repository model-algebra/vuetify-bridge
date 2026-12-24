<script setup lang="ts">
// One field with two inputs, for the bounds of a RANGE; empty when both are empty
import { camelize, computed, ref, useAttrs } from 'vue'
import { useDefaults } from 'vuetify'
import { VField, VInput } from 'vuetify/components'
import { useFieldInput } from '../../composables/useFieldInput'
import { fieldLabel, fieldRules, isEmpty, rangeBound } from '../../schema'
import { nativeInput } from './nativeInput'
import type { FieldControlProps } from './types'

type Bound = 'min' | 'max'
type RangeValue = Record<Bound, unknown>

defineOptions({ inheritAttrs: false })

const props = defineProps<FieldControlProps>()
const value = defineModel<RangeValue | null>()

function useBound(bound: Bound) {
    const field = computed(() => rangeBound(props.field, bound))
    const limit = computed({
        get: () => value.value?.[bound] ?? null,
        set: (changed: unknown) => {
            const range: RangeValue = { min: value.value?.min ?? null, max: value.value?.max ?? null, [bound]: changed }
            value.value = isEmpty(range.min) && isEmpty(range.max) ? null : range
        },
    })
    const { input, label } = useFieldInput(() => field.value, limit, () => props.messages)
    return { input, label, native: computed(() => nativeInput(field.value)) }
}

const { input: min, label: minLabel, native } = useBound('min')
const { input: max, label: maxLabel } = useBound('max')

const rules = computed(() => fieldRules(props.field, props.messages))
const focused = ref(false)

// Looks like the text fields around it: takes their attributes (variant, density...) and the defaults the app gives them
const attrs = useAttrs()
const textFieldDefaults = useDefaults(undefined, 'VTextField')
function propsFor(component: { props: object }) {
    const given = Object.fromEntries(Object.entries(attrs).map(([name, attr]) => [camelize(name), attr]))
    return Object.fromEntries(Object.keys(component.props)
        .map(name => [name, given[name] ?? textFieldDefaults[name]])
        .filter(([, prop]) => prop !== undefined))
}
// The rest goes to the root element, like the attributes of any component
const rootAttrs = computed(() => Object.fromEntries(Object.entries(attrs).filter(([name]) => !(camelize(name) in (VField as any).props))))
const isPlain = computed(() => ['plain', 'underlined'].includes(propsFor(VField as any).variant))
</script>

<template>
    <VInput
        v-bind="{ ...rootAttrs, ...propsFor(VInput as any) }"
        :model-value="value"
        :rules="rules"
        :hint="field.description"
        :readonly="readonly"
        :focused="focused"
        :center-affix="!isPlain"
        class="v-text-field model-range-field"
        :class="{ 'v-input--plain-underlined': isPlain }"
    >
        <template #default="{ id, isDisabled, isReadonly, isValid }">
            <VField
                v-bind="propsFor(VField as any)"
                :id="id.value"
                :label="fieldLabel(field)"
                :focused="focused"
                :disabled="isDisabled.value"
                :error="isValid.value === false"
                active
                dirty
            >
                <template #default="{ props: { class: fieldClass } }">
                    <div
                        :class="fieldClass"
                        class="model-range-inputs"
                        role="group"
                        :aria-label="fieldLabel(field)"
                        @focusin="focused = true"
                        @focusout="focused = false"
                    >
                        <input
                            :id="id.value"
                            v-model="min"
                            :type="native.type"
                            :step="native.step"
                            :aria-label="minLabel"
                            :aria-describedby="`${id.value}-messages`"
                            :readonly="isReadonly.value ?? undefined"
                            :disabled="isDisabled.value ?? undefined"
                            size="1"
                        >
                        <span aria-hidden="true">–</span>
                        <input
                            v-model="max"
                            :type="native.type"
                            :step="native.step"
                            :aria-label="maxLabel"
                            :aria-describedby="`${id.value}-messages`"
                            :readonly="isReadonly.value ?? undefined"
                            :disabled="isDisabled.value ?? undefined"
                            size="1"
                        >
                    </div>
                </template>
            </VField>
        </template>
    </VInput>
</template>

<style scoped>
.model-range-inputs {
    flex-wrap: nowrap;
    column-gap: 8px;
}
.model-range-inputs input {
    flex: 1 1 0;
    min-width: 0;
    text-align: var(--model-range-align, end);
}
</style>
