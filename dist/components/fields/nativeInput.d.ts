import { type FieldLike } from "../../schema";
/** The native input for single-line values of the field. */
export declare const nativeInput: (field: FieldLike) => {
    type: string;
    step: number | "any" | undefined;
};
