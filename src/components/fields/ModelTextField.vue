<script setup lang="ts">
// Single-line input for text, numbers, dates and times, using the native input type of each
import { computed } from 'vue'
import { VTextField } from 'vuetify/components'
import { useFieldInput } from '../../composables/useFieldInput'
import { nativeInput } from './nativeInput'
import type { FieldControlProps } from './types'

const props = defineProps<FieldControlProps>()
const value = defineModel<unknown>()

const { input, label, hint, rules } = useFieldInput(() => props.field, value, () => props.messages)

const native = computed(() => nativeInput(props.field))

const maxLength = computed(() =>
    props.field.type === 'STRING' && typeof props.field.parameters?.length === 'number'
        ? props.field.parameters.length
        : undefined)
</script>

<template>
    <VTextField
        v-model="input"
        :type="native.type"
        :step="native.step"
        :counter="maxLength"
        :label="label"
        :hint="hint"
        :rules="rules"
        :readonly="readonly"
    />
</template>
