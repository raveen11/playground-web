import { renderHook, act } from "@testing-library/react";
import { useCounter } from "./useCounter";

/**
 * =========================================================================
 * ARCHETYPE 2: CUSTOM REACT HOOK TESTING
 * =========================================================================
 * Rules:
 * 1. Use `renderHook(() => useHook())` to execute the hook in a virtual component.
 * 2. Wrap all state-modifying actions inside `act(() => { ... })`.
 * 3. Test initial return values, state transitions, constraints (min/max), and resets.
 */

describe("Custom Hook: useCounter", () => {
  it("should initialize with default value of 0", () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
  });

  it("should initialize with custom initial value", () => {
    const { result } = renderHook(() => useCounter(10));
    expect(result.current.count).toBe(10);
  });

  it("should increment and decrement correctly by step", () => {
    const { result } = renderHook(() => useCounter(5, { step: 2 }));

    act(() => {
      result.current.increment();
    });
    expect(result.current.count).toBe(7);

    act(() => {
      result.current.decrement();
    });
    expect(result.current.count).toBe(5);
  });

  it("should respect min and max constraints", () => {
    const { result } = renderHook(() =>
      useCounter(9, { min: 0, max: 10, step: 2 })
    );

    // Incrementing past max (9 + 2 = 11 -> clamped to 10)
    act(() => {
      result.current.increment();
    });
    expect(result.current.count).toBe(10);

    // Setting value below min
    act(() => {
      result.current.setCustom(-5);
    });
    expect(result.current.count).toBe(0);
  });

  it("should reset to original initialValue", () => {
    const { result } = renderHook(() => useCounter(42));

    act(() => {
      result.current.increment();
      result.current.increment();
    });
    expect(result.current.count).toBe(44);

    act(() => {
      result.current.reset();
    });
    expect(result.current.count).toBe(42);
  });
});
