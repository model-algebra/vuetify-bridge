import { fieldKind, type FieldLike } from "../../schema";

const INPUT_TYPES: Record<string, string> = {
    integer: 'number',
    number: 'number',
    date: 'date',
    time: 'time',
    datetime: 'datetime-local',
};

function stepOf(field: FieldLike): number | 'any' | undefined {
    switch (fieldKind(field)) {
        case 'integer': return 1;
        case 'number': {
            const scale = field.type === 'DECIMAL' ? field.parameters?.scale : undefined;
            return typeof scale === 'number' ? 10 ** -scale : 'any';
        }
        case 'time':
        case 'datetime': return 1; // Seconds
        default: return undefined;
    }
}

/** The native input for single-line values of the field. */
export const nativeInput = (field: FieldLike) => ({ type: INPUT_TYPES[fieldKind(field)] ?? 'text', step: stepOf(field) });
