export const ok = (value) => ({ ok: true, value });
export const err = (error) => ({ ok: false, error });
export function unwrap(result) {
    if (!result.ok)
        throw result.error;
    return result.value;
}
