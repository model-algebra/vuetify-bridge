import { computed, inject, unref, type ComputedRef, type InjectionKey, type Ref } from "vue";
import { defaultTreeTexts, type TreeTexts } from "../schema";

/** Texts of every tree of the app, e.g. in another language; a ref or computed for texts that change with it. */
export const TreeTextsKey: InjectionKey<Partial<TreeTexts> | Ref<Partial<TreeTexts>>> = Symbol('vuetify-bridge tree texts');

/** The texts of a tree: the defaults, then those provided to the app, then its own. */
export function useTreeTexts(own: () => Partial<TreeTexts> | undefined = () => undefined): ComputedRef<TreeTexts> {
    const provided = inject(TreeTextsKey, undefined);
    return computed(() => ({ ...defaultTreeTexts, ...unref(provided), ...own() }));
}
