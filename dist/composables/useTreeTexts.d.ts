import { type ComputedRef, type InjectionKey, type Ref } from "vue";
import { type TreeTexts } from "../schema";
/** Texts of every tree of the app, e.g. in another language; a ref or computed for texts that change with it. */
export declare const TreeTextsKey: InjectionKey<Partial<TreeTexts> | Ref<Partial<TreeTexts>>>;
/** The texts of a tree: the defaults, then those provided to the app, then its own. */
export declare function useTreeTexts(own?: () => Partial<TreeTexts> | undefined): ComputedRef<TreeTexts>;
