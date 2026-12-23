import { fireEvent, render, screen } from '@testing-library/vue'
import { filterRows, type ModelLike } from '../schema'
import ModelTable from './ModelTable.vue'

const event: ModelLike = {
    metadata: { name: 'Event' },
    fields: [
        { name: 'id', type: 'INT32', primaryKey: true } as any,
        { name: 'at', type: 'TIMESTAMP_TZ', filterable: { ops: ['>='] } },
        { name: 'local', type: 'TIMESTAMP', filterable: { ops: ['<='] } },
    ],
}

function setup(filters: Record<string, unknown> = {}) {
    const onQuery = vi.fn()
    const { rerender } = render(ModelTable, { props: { model: event, items: [], itemsLength: 0, filters, 'onUpdate:query': onQuery } })
    const [time] = screen.getAllByLabelText('Time') as HTMLInputElement[]
    return { onQuery, rerender, date: screen.getByLabelText('At ≥', { selector: 'input' }) as HTMLInputElement, time }
}

describe('Filter by date and time', () => {
    test('filters by a date alone, and by the time once it is given', async () => {
        const { onQuery, date, time } = setup()
        expect(time).toBeDisabled()
        await fireEvent.update(date, '2026-12-20')
        expect(onQuery).toHaveBeenLastCalledWith(expect.objectContaining({ 'at.gte': '2026-12-20' }))
        await fireEvent.update(time, '10:30')
        expect(onQuery).toHaveBeenLastCalledWith(expect.objectContaining({ 'at.gte': new Date('2026-12-20T10:30').toISOString() }))
        await fireEvent.update(time, '')
        expect(onQuery).toHaveBeenLastCalledWith(expect.objectContaining({ 'at.gte': '2026-12-20' }))
        await fireEvent.update(date, '')
        expect(onQuery.mock.lastCall![0]).not.toHaveProperty('at.gte')
    })

    test('waits for the whole year', async () => {
        const { onQuery, date } = setup()
        onQuery.mockClear()
        for (const year of ['0002', '0020', '0202']) await fireEvent.update(date, `${year}-12-20`)
        expect(onQuery).not.toHaveBeenCalled()
    })

    test('shows the value given, and is emptied with the filters', async () => {
        const { date, time } = setup({ 'at.gte': new Date('2026-12-20T10:30').toISOString() })
        expect([date.value, time.value]).toEqual(['2026-12-20', '10:30'])
        await fireEvent.click(screen.getByText('Clear filters'))
        expect([date.value, time.value]).toEqual(['', ''])
    })

    test('a date alone is its local midnight for rows filtered in the browser', () => {
        const rows = ['2026-12-19T23:59:59', '2026-12-20T00:00:00', '2026-12-20T00:00:01']
            .map((local, id) => ({ id, local, at: new Date(local).toISOString() }))
        expect(filterRows(event, rows, { 'at.gte': '2026-12-20' }).map(r => r.id)).toEqual([1, 2])
        expect(filterRows(event, rows, { 'local.lte': '2026-12-20' }).map(r => r.id)).toEqual([0, 1])
    })
})
