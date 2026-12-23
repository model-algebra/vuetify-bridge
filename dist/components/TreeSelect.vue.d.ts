import type { TreeItem, TreeTexts, TreeValue } from '../schema';
declare const __VLS_export: <V extends TreeValue>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<({
        /** The items in a flat list, each with the value of its parent. */
        items: readonly TreeItem<V>[];
        /** The text of the button while nothing is selected; the number of the selected items is added to it. */
        label: string;
        /** Titles of selected values that may be missing in `items`. */
        titles?: ReadonlyMap<V, string>;
        loading?: boolean;
        /** A message shown above the tree, e.g. why the items could not be loaded. */
        error?: string | null;
        /** Overrides of the texts, e.g. in another language; see TreeTextsKey for the whole app. */
        texts?: Partial<TreeTexts>;
    } & {
        modelValue: V[];
        /** Whether the menu is open, e.g. to load the items when it opens. */
        open?: boolean;
    }) & {
        "onUpdate:modelValue"?: ((value: V[]) => any) | undefined;
        "onUpdate:open"?: ((value: boolean) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {};
    emit: ((evt: "update:modelValue", value: V[]) => void) & ((evt: "update:open", value: boolean) => void);
}>) => import("vue").VNode & {
    __ctx?: Awaited<typeof __VLS_setup>;
};
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_PrettifyLocal<T> = (T extends any ? {
    [K in keyof T]: T[K];
} : {
    [K in keyof T as K]: T[K];
}) & {};
