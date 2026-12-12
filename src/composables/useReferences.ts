import { inject, type InjectionKey } from "vue";
import type { ForeignKey } from "../schema";

/** A record a foreign key may refer to: the value stored in the key, and the title shown for it. */
export interface ReferenceItem {
    value: unknown;
    title: string;
}

/**
 * Where the records referenced by foreign keys come from, e.g. the app's API. With one provided, foreign key fields
 * of forms and filters are chosen from a list searched as the user types; without, they are typed as values.
 */
export interface ReferenceSource {
    /** Records of the referenced model matching the typed text; the first ones when the text is empty. */
    search(key: ForeignKey, text: string): Promise<ReferenceItem[]>;
    /** The record with the value, to show its title; undefined when it is not found or may not be read. */
    get(key: ForeignKey, value: unknown): Promise<ReferenceItem | undefined>;
}

/** Provides the referenced records to every form and filter bar: app.provide(ReferencesKey, source). */
export const ReferencesKey: InjectionKey<ReferenceSource> = Symbol('vuetify-bridge references');

/** The source of referenced records the app or an enclosing component provides, if any. Call in setup. */
export function useReferences(): ReferenceSource | undefined {
    return inject(ReferencesKey, undefined);
}
