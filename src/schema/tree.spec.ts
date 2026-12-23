import { branchValues, buildTree, initiallyOpened, visibleRows, type TreeItem } from './tree'

const item = (value: number, title: string, parent: number | null, count = 1): TreeItem<number> => ({ value, title, parent, count })

describe('buildTree', () => {
    it('puts each item under its parent, keeping the order of the list', () => {
        const tree = buildTree([
            item(3, 'Бездрик', 2),
            item(2, 'Бездрицька сільська громада', 1),
            item(5, 'Суми', 4, 2),
            item(4, 'Сумська міська громада', 1, 2),
            item(1, 'Сумський район', null, 3),
            item(9, 'Харків', null),
        ])
        expect(tree.map(n => n.title)).toEqual(['Сумський район', 'Харків'])
        expect(tree[0].children!.map(n => n.title)).toEqual(['Бездрицька сільська громада', 'Сумська міська громада'])
        expect(tree[0].children![1].children![0]).toMatchObject({ title: 'Суми', count: 2 })
        expect(tree[1].children).toBeUndefined()
    })

    it('makes an item whose parent is not listed a root', () => {
        expect(buildTree([item(5, 'Суми', 4)]).map(n => n.value)).toEqual([5])
    })

    it('cuts a loop in the hierarchy', () => {
        const tree = buildTree([item(1, 'A', 2), item(2, 'B', 1)])
        expect(tree.map(n => n.value).sort()).toEqual([1, 2])
    })
})

describe('visibleRows', () => {
    const tree = buildTree([
        item(2, 'Сумська область', null, 3),
        item(3, 'Шосткинський район', 2, 2),
        item(4, 'Шостка', 3, 2),
        item(5, 'Сумський район', 2, 1),
        item(6, 'Суми', 5, 1),
        item(9, 'Харків', null),
    ])
    const names = (rows: ReturnType<typeof visibleRows>) => rows.map(r => `${'  '.repeat(r.depth)}${r.node.title}${r.branch ? (r.open ? ' -' : ' +') : ''}`)

    it('shows only the items of open branches', () => {
        expect(names(visibleRows(tree, new Set()))).toEqual(['Сумська область +', 'Харків'])
        expect(names(visibleRows(tree, new Set([2])))).toEqual(['Сумська область -', '  Шосткинський район +', '  Сумський район +', 'Харків'])
    })

    it('while searching, shows the found items and opens the branches above them', () => {
        expect(names(visibleRows(tree, new Set(), 'шостк'))).toEqual(['Сумська область -', '  Шосткинський район -', '    Шостка'])
        expect(names(visibleRows(tree, new Set(), 'суми'))).toEqual(['Сумська область -', '  Сумський район -', '    Суми'])
        expect(names(visibleRows(tree, new Set(), 'nothing'))).toEqual([])
    })

    it('shows the items under a found one as the user opens it', () => {
        expect(names(visibleRows(tree, new Set(), 'область'))).toEqual(['Сумська область +'])
        expect(names(visibleRows(tree, new Set([2]), 'область'))).toEqual(['Сумська область -', '  Шосткинський район +', '  Сумський район +'])
        // Found itself and above a found item: opened for that one only, unless the user opens it
        const deeper = buildTree([item(2, 'Шосткинський район', null), item(3, 'Шосткинська громада', 2), item(4, 'Ямпільська громада', 2)])
        expect(names(visibleRows(deeper, new Set(), 'шостк'))).toEqual(['Шосткинський район -', '  Шосткинська громада'])
        expect(names(visibleRows(deeper, new Set([2]), 'шостк'))).toEqual(['Шосткинський район -', '  Шосткинська громада', '  Ямпільська громада'])
    })
})

describe('initiallyOpened', () => {
    const tree = buildTree([item(1, 'A', null), item(2, 'B', 1), item(3, 'C', 2), item(4, 'D', null), item(5, 'E', 4)])

    it('opens a small tree whole, and a large one down to the selected items', () => {
        expect(initiallyOpened(tree, new Set()).sort()).toEqual([1, 2, 4])
        expect(initiallyOpened(tree, new Set([3]), 4).sort()).toEqual([1, 2])
        expect(initiallyOpened(tree, new Set([1]), 4)).toEqual([])
    })
})

describe('branchValues', () => {
    it('gives an item and all under it', () => {
        const tree = buildTree([item(1, 'A', null), item(2, 'B', 1), item(3, 'C', 2), item(4, 'D', 1)])
        expect([...branchValues(tree, 2)]).toEqual([2, 3])
        expect(branchValues(tree, 9).size).toBe(0)
    })
})
