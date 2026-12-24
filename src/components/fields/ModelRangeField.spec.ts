import { fireEvent, render, screen } from '@testing-library/vue'
import { fieldKind, fieldRules, formatValue, type FieldLike } from '../../schema'
import { createVuetify } from 'vuetify'
import ModelFields from '../ModelFields.vue'
import ModelField from './ModelField.vue'

const range = (type: string, constraints = {}): FieldLike => ({ name: 'period', type: 'RANGE', parameters: { items: { type } }, constraints })
const check = (field: FieldLike, value: unknown) => fieldRules(field)[0](value)

describe('RANGE fields', () => {
    test('are edited with an input for each bound', async () => {
        const { emitted, rerender } = render(ModelField, { props: { field: range('DATE'), modelValue: null } })
        const last = () => (emitted() as Record<string, unknown[][]>)['update:modelValue'].slice(-1)[0][0]
        expect(screen.getByLabelText('Period from')).toHaveAttribute('type', 'date')

        await fireEvent.update(screen.getByLabelText('Period from'), '2026-05-10')
        expect(last()).toEqual({ min: '2026-05-10', max: null })
        await rerender({ modelValue: last() })
        expect(await screen.findByText('Period must have both a start and an end')).toBeInTheDocument()

        await fireEvent.update(screen.getByLabelText('Period to'), '2026-05-01')
        expect(last()).toEqual({ min: '2026-05-10', max: '2026-05-01' })
        await rerender({ modelValue: last() })
        expect(await screen.findByText('Period must not end before it starts')).toBeInTheDocument()

        await fireEvent.update(screen.getByLabelText('Period from'), '')
        await rerender({ modelValue: last() })
        await fireEvent.update(screen.getByLabelText('Period to'), '')
        expect(last()).toBeNull()
    })

    test('look like one field, with its label, attributes and the defaults of text fields', () => {
        const { container } = render(ModelField, {
            props: { field: range('INT32'), modelValue: null },
            attrs: { density: 'compact' },
            global: { plugins: [createVuetify({ defaults: { VTextField: { variant: 'outlined' } } })] },
        })
        expect(container.querySelectorAll('.v-field')).toHaveLength(1)
        expect(container.querySelector('.v-field label')).toHaveTextContent(/^Period$/)
        expect(container.querySelector('.v-field')).toHaveClass('v-field--variant-outlined')
        expect(container.querySelector('.v-input')).toHaveClass('v-input--density-compact')
    })

    test('take the width of one control in forms, except dates with times', () => {
        const width = (type: string) => {
            const { container, unmount } = render(ModelFields, { props: { model: { fields: [range(type)] } as any, modelValue: {} } })
            const classes = container.querySelector('.v-col-12')!.className
            unmount()
            return classes
        }
        expect(width('DATE')).toContain('v-col-md-6')
        expect(width('DECIMAL')).toContain('v-col-md-6')
        expect(width('TIMESTAMP_TZ')).toContain('v-col-md-12')
    })

    test('are not editable when readonly', () => {
        render(ModelField, { props: { field: range('INT32'), modelValue: { min: 1, max: 5 }, readonly: true } })
        expect(screen.getByLabelText('Period from')).toHaveAttribute('readonly')
        expect(screen.getByLabelText('Period to')).toHaveAttribute('readonly')
    })

    test('show the value given', () => {
        render(ModelField, { props: { field: range('INT32'), modelValue: { min: 1, max: 5 } } })
        expect(screen.getByLabelText('Period from')).toHaveValue(1)
        expect(screen.getByLabelText('Period to')).toHaveValue(5)
    })

    test('check both bounds and their order', () => {
        expect(check(range('INT16'), { min: 1, max: 1 })).toBe(true)
        expect(check(range('INT16'), { min: 1.5, max: 2 })).toBe('Period from must be a whole number')
        expect(check(range('INT16'), { min: 1, max: 40000 })).toBe('Period to must be at most 32767')
        expect(check(range('INT32'), { min: 10, max: 9 })).toBe('Period must not end before it starts')
        expect(check(range('TIME'), { min: '10:30:00', max: '10:30' })).toBe(true)
        expect(check(range('TIME'), { min: '10:30', max: '09:00' })).not.toBe(true)
        expect(check(range('TIMESTAMP_TZ'), { min: '2026-05-01T01:00:00+03:00', max: '2026-04-30T23:00:00Z' })).toBe(true)
        expect(check(range('DATE'), null)).toBe(true)
        expect(check(range('DATE', { nullable: false }), null)).toBe('Period is required')
    })

    test('are shown as both bounds', () => {
        expect(formatValue(range('INT32'), { min: 1000, max: 5000 }, 'en')).toBe('1,000 – 5,000')
        expect(fieldKind(range('TEXT'))).toBe('unsupported')
    })
})
