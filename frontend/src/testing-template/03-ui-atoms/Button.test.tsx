import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

/**
 * =========================================================================
 * ARCHETYPE 3: REUSABLE UI COMPONENT TESTING
 * =========================================================================
 * Rules:
 * 1. Query by accessible role (e.g. `getByRole('button', { name: /save/i })`).
 * 2. Simulate clicks with `userEvent` rather than `fireEvent`.
 * 3. Verify variant classes, loading state (`aria-busy`), and disabled behavior.
 * 4. Ensure click handlers are NOT triggered when disabled or loading.
 */

describe("Reusable UI Atom: Button", () => {
  it("should render children text correctly", () => {
    render(<Button>Click Me</Button>);
    
    const button = screen.getByRole("button", { name: /click me/i });
    expect(button).toBeInTheDocument();
  });

  it("should handle user click events", async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();

    render(<Button onClick={handleClick}>Submit</Button>);

    const button = screen.getByRole("button", { name: /submit/i });
    await user.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("should be disabled and not trigger onClick when disabled prop is true", async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();

    render(
      <Button disabled onClick={handleClick}>
        Disabled Action
      </Button>
    );

    const button = screen.getByRole("button", { name: /disabled action/i });
    expect(button).toBeDisabled();

    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("should show loading spinner and disable button when isLoading is true", async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();

    render(
      <Button isLoading onClick={handleClick}>
        Save Changes
      </Button>
    );

    const button = screen.getByRole("button", { name: /save changes/i });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(screen.getByTestId("button-spinner")).toBeInTheDocument();

    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("should render left icon when provided", () => {
    render(<Button leftIcon={<span>🚀</span>}>Launch</Button>);

    expect(screen.getByTestId("button-icon")).toHaveTextContent("🚀");
    expect(screen.getByRole("button", { name: /launch/i })).toBeInTheDocument();
  });
});
