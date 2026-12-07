import { renderHook, act } from "@testing-library/react";
import { useToggle } from "./useToggle";

describe("useToggle (no props)", () => {
    it("should initialize with default state (false)", () => {
        // 1. Call renderHook with an empty callback
        const { result } = renderHook(() => useToggle());

        // 2. Assert initial value
        expect(result.current.value).toBe(false);
    });

    it("should toggle value when toggle() is called", () => {
        const { result } = renderHook(() => useToggle());

        // 3. Wrap state actions inside act()
        act(() => {
            result.current.toggle();
        });

        expect(result.current.value).toBe(true);

        act(() => {
            result.current.toggle();
        });

        expect(result.current.value).toBe(false);
    });

    it("should set value to true and false using explicit setters", () => {
        const { result } = renderHook(() => useToggle());

        act(() => {
            result.current.setTrue();
        });
        expect(result.current.value).toBe(true);

        act(() => {
            result.current.setFalse();
        });
        expect(result.current.value).toBe(false);
    });
});
