import { useState, useCallback } from "react";

export interface UseCounterOptions {
  min?: number;
  max?: number;
  step?: number;
}

export function useCounter(initialValue: number = 0, options: UseCounterOptions = {}) {
  const { min = -Infinity, max = Infinity, step = 1 } = options;
  const [count, setCount] = useState(() =>
    Math.min(Math.max(initialValue, min), max)
  );

  const increment = useCallback(() => {
    setCount((prev) => Math.min(prev + step, max));
  }, [max, step]);

  const decrement = useCallback(() => {
    setCount((prev) => Math.max(prev - step, min));
  }, [min, step]);

  const reset = useCallback(() => {
    setCount(Math.min(Math.max(initialValue, min), max));
  }, [initialValue, min, max]);

  const setCustom = useCallback(
    (val: number) => {
      setCount(Math.min(Math.max(val, min), max));
    },
    [min, max]
  );

  return {
    count,
    increment,
    decrement,
    reset,
    setCustom,
  };
}
