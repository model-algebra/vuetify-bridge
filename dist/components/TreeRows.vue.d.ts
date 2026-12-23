import type { TreeState } from '../composables/useTree';
import type { TreeTexts, TreeValue } from '../schema';
declare const __VLS_export: <V extends TreeValue>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<{
        state: TreeState<V>;
        selected: ReadonlySet<V>;
        texts: TreeTexts;
        /** Choose one item by a click on it, instead of checking any of them. */
        single?: boolean;
        /** Say that there are no items when there are none: not while they load. */
        empty?: boolean;
    } & {
        onToggle?: ((value: V, on: boolean) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {};
    emit: (evt: "toggle", value: V, on: boolean) => void;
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
