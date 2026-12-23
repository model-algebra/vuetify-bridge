import { fireEvent, render, screen, waitFor } from '@testing-library/vue'
import { ReferencesKey, type ReferenceSource } from '../../composables/useReferences'
import { TreeTextsKey } from '../../composables/useTreeTexts'
import type { FieldLike, ModelLike, TreeItem } from '../../schema'
import ModelForm from '../ModelForm.vue'
import ModelTable from '../ModelTable.vue'
import ModelField from './ModelField.vue'

const places: TreeItem[] = [
    { value: 1, title: 'Oblast' },
    { value: 2, title: 'Raion', parent: 1 },
    { value: 3, title: 'Town', parent: 2 },
    { value: 4, title: 'Other oblast' },
]
const reference = (name: string, ref: string, nullable = true): FieldLike =>
    ({ name, label: name === 'parentId' ? 'Parent' : ref, type: 'INT64', constraints: { nullable, foreignKey: { ref, field: 'id' } } })
const place: ModelLike = {
    metadata: { name: 'Place' },
    fields: [{ name: 'id', type: 'INT64', constraints: { primaryKey: true } }, { name: 'name', type: 'STRING' }, reference('parentId', 'Place')],
}

function source(load = async () => places): ReferenceSource {
    return {
        search: async () => [],
        get: async (_key, value) => places.find(p => p.value === value) as { value: unknown, title: string } | undefined,
        tree: key => key.ref === 'Place' ? { parentField: 'parentId', load } : undefined,
    }
}
const provide = (references: ReferenceSource) => ({ provide: { [ReferencesKey as symbol]: references } })
const show = (field: FieldLike, modelValue: unknown, references = source(), more = {}) =>
    render(ModelField, { props: { field, modelValue, ...more }, global: provide(references) })
const lastValue = (emitted: Record<string, unknown[]>) => (emitted['update:modelValue']?.slice(-1)[0] as unknown[] | undefined)?.[0]
const open = (label: string) => fireEvent.click(screen.getByLabelText(label))
const row = (title: string) => screen.getAllByRole('treeitem').find(one => one.querySelector('.tree-select-title')!.textContent === title)!
const choice = (title: string) => row(title).querySelector('.tree-select-label') as HTMLButtonElement

describe('ModelTreeField', () => {
    test('is the control of foreign keys to models with a hierarchy only', () => {
        const { container } = show(reference('placeId', 'Place'), null)
        expect(container.querySelector('.model-tree-field')).toBeInTheDocument()
        const other = show(reference('userId', 'User'), null)
        expect(other.container.querySelector('.v-autocomplete')).toBeInTheDocument()
    })

    test('shows the title of the chosen record, loads the tree when opened, and gives the key of another', async () => {
        const load = vi.fn(async () => places)
        const { emitted } = show(reference('placeId', 'Place'), 3, source(load))
        await waitFor(() => expect(screen.getByLabelText('Place')).toHaveValue('Town'))
        expect(load).not.toHaveBeenCalled()
        await open('Place')
        await waitFor(() => expect(row('Town')).toHaveAttribute('aria-selected', 'true'))
        await fireEvent.click(choice('Raion'))
        expect(lastValue(emitted())).toBe(2)
        await waitFor(() => expect(screen.getByLabelText('Place')).toHaveAttribute('aria-expanded', 'false'))
    })

    test('opens with the keyboard and searches', async () => {
        show(reference('placeId', 'Place'), null)
        await fireEvent.keyDown(screen.getByLabelText('Place'), { key: 'Enter' })
        await waitFor(() => expect(screen.getAllByRole('treeitem')).toHaveLength(4))
        await fireEvent.update(screen.getByPlaceholderText('Search'), 'town')
        expect(screen.getAllByRole('treeitem').map(one => one.textContent)).toEqual(['Oblast', 'Raion', 'Town'])
    })

    test('is not opened when read-only, and says why the records could not be loaded', async () => {
        const failing = source(async () => { throw new Error('No connection') })
        const { unmount } = show(reference('placeId', 'Place'), 3, failing, { readonly: true })
        await open('Place')
        expect(screen.queryByText('No connection')).not.toBeInTheDocument()
        unmount()
        show(reference('placeId', 'Place'), 3, failing)
        await open('Place')
        expect(await screen.findByText('No connection')).toBeInTheDocument()
    })

    test('can be emptied unless it is required', async () => {
        const { emitted, unmount } = show(reference('placeId', 'Place'), 3)
        await waitFor(() => expect(screen.getByLabelText('Place')).toHaveValue('Town'))
        await fireEvent.click(document.querySelector('.v-field__clearable .v-icon')!)
        await waitFor(() => expect(lastValue(emitted())).toBeNull())
        unmount()
        show(reference('placeId', 'Place', false), 3)
        expect(document.querySelector('.v-field__clearable')).toBeNull()
    })

    test('a required one stops the submit while it is empty', async () => {
        const visit: ModelLike = { metadata: { name: 'Visit' }, fields: [reference('placeId', 'Place', false)] }
        const { emitted } = render(ModelForm, { props: { model: visit, modelValue: {}, mode: 'create' }, global: provide(source()) })
        await fireEvent.click(screen.getByRole('button', { name: /save|create/i }))
        expect(await screen.findByText(/required/i)).toBeInTheDocument()
        expect(emitted().submit).toBeUndefined()
        await open('Place')
        await waitFor(() => expect(screen.getAllByRole('treeitem')).toHaveLength(4))
        await fireEvent.click(choice('Town'))
        await fireEvent.click(screen.getByRole('button', { name: /save|create/i }))
        await waitFor(() => expect(emitted().submit).toEqual([[expect.objectContaining({ placeId: 3 })]]))
    })

    test('a record is not offered itself and those under it as its parent', async () => {
        render(ModelForm, { props: { model: place, modelValue: { id: 2, name: 'Raion', parentId: 1 } }, global: provide(source()) })
        await open('Parent')
        await waitFor(() => expect(screen.getAllByRole('treeitem')).toHaveLength(4))
        expect(['Oblast', 'Raion', 'Town', 'Other oblast'].map(title => choice(title).disabled)).toEqual([false, true, true, false])
    })

    test('filters a table, with the texts of the app', async () => {
        const visits: ModelLike = { metadata: { name: 'Visit' }, fields: [{ ...reference('placeId', 'Place'), filterable: { op: '=' } } as FieldLike] }
        const onQuery = vi.fn()
        const { provide: provided } = provide(source())
        render(ModelTable, {
            props: { model: visits, items: [], itemsLength: 0, 'onUpdate:query': onQuery },
            global: { provide: { ...provided, [TreeTextsKey as symbol]: { search: 'Пошук' } } },
        })
        await fireEvent.click(screen.getByRole('combobox', { name: 'Place' }))
        await waitFor(() => expect(screen.getAllByRole('treeitem')).toHaveLength(4))
        expect(screen.getByPlaceholderText('Пошук')).toBeInTheDocument()
        await fireEvent.click(choice('Raion'))
        expect(onQuery).toHaveBeenLastCalledWith(expect.objectContaining({ placeId: 2 }))
    })
})
