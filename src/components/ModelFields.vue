<script setup lang="ts">
// Controls of the fields of a record and its table-level checks, without a VForm: the body of ModelForm and of sub-forms.
// Every control, the checks included, registers with the enclosing VForm, so validating the form validates nested records too.
import { computed, useSlots } from 'vue'
import { VAlert, VCol, VInput, VRow } from 'vuetify/components'
import ModelFormField from './ModelFormField'
import { provideFormFields } from '../composables/useFormFields'
import {
    fieldKind, formOf, formOptions, isVisible, rangeBound, recordErrors, selectFields,
    type FieldLike, type FormMode, type ModelLike, type ModelsOption, type ValidationMessages,
} from '../schema'

const props = withDefaults(defineProps<{
    model: ModelLike
    mode?: FormMode
    /** Names of the fields to show, in this order; the order of the form model, or all fields of the model, by default. */
    fields?: string[]
    exclude?: string[]
    messages?: Partial<ValidationMessages>
    /** Models referenced by OBJECT fields; inherited from the enclosing form when not given. */
    models?: ModelsOption
}>(), {
    mode: 'edit',
})

const record = defineModel<Record<string, unknown>>({ required: true })

defineSlots<{
    /** A layout of your own instead of the grid: place fields with <ModelFormField name="…" />. */
    default?: (props: {
        fields: FieldLike[]
        record: Record<string, unknown>
        update: (name: string, value: unknown) => void
        mode: FormMode
    }) => any
    /** Replaces the control of one field, e.g. #field.title */
    [name: `field.${string}`]: (props: {
        field: FieldLike
        value: unknown
        update: (value: unknown) => void
        readonly: boolean
    }) => any
}>()

const slots = useSlots()

const shownFields = computed(() =>
    selectFields(props.model, props.fields ?? formOf(props.model).order, props.exclude)
        .filter(field => isVisible(field, props.mode) && formOptions(field).hidden !== true))

const errors = computed(() => recordErrors(props.model, record.value, props.messages))
const checkRules = [() => errors.value.length === 0 || errors.value[0]]

// Short values share a row on wider screens, text and structured values take the whole row
const WIDE_KINDS = new Set(['longText', 'json', 'tags', 'multiEnum', 'object', 'objectList'])
// Two dates with times don't fit into the width of one control
const isWide = (field: FieldLike) => {
    const kind = fieldKind(field)
    return WIDE_KINDS.has(kind) || (kind === 'range' && fieldKind(rangeBound(field, 'min')) === 'datetime')
}
const columns = (field: FieldLike) => formOptions(field).cols ?? (isWide(field) ? 12 : 6)

function update(name: string, value: unknown) {
    record.value = { ...record.value, [name]: value }
}

provideFormFields({
    model: () => props.model,
    record,
    update,
    mode: () => props.mode,
    messages: () => props.messages,
    slots,
})
</script>

<template>
    <slot :fields="shownFields" :record="record" :update="update" :mode="mode">
        <VRow>
            <VCol v-for="field in shownFields" :key="field.name" cols="12" :md="columns(field)">
                <ModelFormField :name="field.name" :field="field" />
            </VCol>
        </VRow>
    </slot>
    <VAlert v-for="error in errors" :key="error" type="error" variant="tonal" density="compact" class="mb-2">
        {{ error }}
    </VAlert>
    <!-- Not shown: makes the table-level checks part of the validation of the form -->
    <VInput :model-value="record" :rules="checkRules" class="d-none" hide-details />
</template>
