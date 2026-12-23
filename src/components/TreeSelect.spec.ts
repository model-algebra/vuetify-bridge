import { fireEvent, render, screen, waitFor, within } from '@testing-library/vue'
import type { TreeItem } from '../schema'
import TreeSelect from './TreeSelect.vue'

const items: TreeItem<number>[] = [
    { value: 1, title: 'Fruit', count: 3 },
    { value: 2, title: 'Apple', parent: 1, count: 2 },
    { value: 3, title: 'Pear', parent: 1, count: 0 },
    { value: 4, title: 'Bread', parent: null },
]

const row = (title: string) => screen.getByText(title).closest('.tree-select-row') as HTMLElement

describe('TreeSelect', () => {
    it('selects any items of the tree, and closes and opens branches', async () => {
        const onUpdate = vi.fn()
        const { rerender } = render(TreeSelect, { props: { modelValue: [], items, label: 'Goods', 'onUpdate:modelValue': onUpdate } })
        await fireEvent.click(screen.getByRole('button', { name: 'Goods' }))
        await waitFor(() => expect(screen.getByText('Apple')).toBeInTheDocument())
        expect(within(row('Fruit')).getByText('3')).toBeInTheDocument()
        expect(within(row('Pear')).getByText('0')).toBeInTheDocument()

        await fireEvent.click(within(row('Fruit')).getByRole('checkbox'))
        expect(onUpdate).toHaveBeenLastCalledWith([1])
        await rerender({ modelValue: [1] })
        await fireEvent.click(within(row('Bread')).getByRole('checkbox'))
        expect(onUpdate).toHaveBeenLastCalledWith([1, 4])
        await rerender({ modelValue: [1, 4] })
        // The name of the button goes on with the content of the open menu, which it owns
        expect(screen.getByRole('button', { name: /^Goods: 2/ })).toBeInTheDocument()

        await fireEvent.click(screen.getByRole('button', { name: 'Collapse' }))
        expect(screen.queryByText('Apple')).not.toBeInTheDocument()
        // New items keep what the user closed
        await rerender({ items: [...items] })
        expect(screen.queryByText('Apple')).not.toBeInTheDocument()

        await fireEvent.update(screen.getByPlaceholderText('Search'), 'app')
        expect(screen.getByText('Apple')).toBeInTheDocument()
        expect(screen.queryByText('Bread')).not.toBeInTheDocument()

        await fireEvent.click(screen.getByText('Clear'))
        expect(onUpdate).toHaveBeenLastCalledWith([])
    })

    it('lists selected values that are not among the items apart, by the titles given', async () => {
        const onUpdate = vi.fn()
        const onOpen = vi.fn()
        render(TreeSelect, {
            props: {
                modelValue: [7], items: [], label: 'Goods', titles: new Map([[7, 'Milk']]), texts: { noItems: 'Nothing' },
                'onUpdate:modelValue': onUpdate, 'onUpdate:open': onOpen,
            },
            attrs: { class: 'own' },
        })
        const button = screen.getByRole('button', { name: 'Milk' })
        expect(button).toHaveClass('own', 'tree-select')
        await fireEvent.click(button)
        expect(onOpen).toHaveBeenLastCalledWith(true)
        await waitFor(() => expect(screen.getByText('Selected, not listed')).toBeInTheDocument())
        expect(screen.getByText('Nothing')).toBeInTheDocument()
        await fireEvent.click(screen.getByLabelText('Milk'))
        expect(onUpdate).toHaveBeenLastCalledWith([])
    })
})
