import { type ComputedRef, type InjectionKey, type Ref } from "vue";
import { type ListTexts } from "../schema";
/**
 * Texts of every table of the app, e.g. in another language: app.provide(ListTextsKey, { sortBy: 'Сортувати' }).
 * A ref or computed may be provided, for texts that change with the language.
 */
export declare const ListTextsKey: InjectionKey<Partial<ListTexts> | Ref<Partial<ListTexts>>>;
/** The texts of a table: the defaults, then those provided to the app, then those of the table. */
export declare function useListTexts(own: () => Partial<ListTexts> | undefined): ComputedRef<ListTexts>;
