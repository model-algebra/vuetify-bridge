import { type InjectionKey, type Ref } from "vue";
import type { FieldLike } from "../schema";
/** The title of an enum value, shown in its place in selects: in forms and in the filters of tables. */
export type EnumTitle = (value: string, field: FieldLike) => string;
/**
 * Titles of the enum values of every form and table of the app, e.g. in its language:
 * app.provide(EnumTitlesKey, value => t(`enum.${value}`)). A function that reads reactive state (the language) is
 * called again when that state changes. Without it, the values themselves are shown.
 */
export declare const EnumTitlesKey: InjectionKey<EnumTitle | Ref<EnumTitle>>;
/** The title of an enum value: from the function provided to the app, or the value itself. */
export declare function useEnumTitle(): EnumTitle;
