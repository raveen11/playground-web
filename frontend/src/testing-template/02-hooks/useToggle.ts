// useToggle.ts
import { useState, useCallback } from "react";

export function useToggle() {
    const [value, setValue] = useState(false);

    const toggle = useCallback(() => setValue((prev) => !prev), []);
    const setTrue = useCallback(() => setValue(true), []);
    const setFalse = useCallback(() => setValue(false), []);

    return { value, toggle, setTrue, setFalse };
}
