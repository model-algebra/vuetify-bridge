import { computed, inject, unref, type ComputedRef, type InjectionKey, type Ref } from "vue";
import { resolveListTexts, type ListTexts } from "../schema";

/**
 * Texts of every table of the app, e.g. in another language: app.provide(ListTextsKey, { sortBy: 'Сортувати' }).
 * A ref or computed may be provided, for texts that change with the language.
 */
export const ListTextsKey: InjectionKey<Partial<ListTexts> | Ref<Partial<ListTexts>>> = Symbol('vuetify-bridge list texts');

/** The texts of a table: the defaults, then those provided to the app, then those of the table. */
export function useListTexts(own: () => Partial<ListTexts> | undefined): ComputedRef<ListTexts> {
    const provided = inject(ListTextsKey, undefined);
    return computed(() => resolveListTexts(unref(provided), own()));
}
