import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TaskForm } from "./TaskForm";

/**
 * =========================================================================
 * ARCHETYPE 4: INTERACTIVE FORM & FEATURE COMPONENT TESTING
 * =========================================================================
 * Rules:
 * 1. Test validation error states (trigger invalid submit and assert `role="alert"`).
 * 2. Test user typing into input fields.
 * 3. Test successful submission with exact payload.
 * 4. Notice: We do NOT re-test Button's internal styling here; we test the form contract!
 */

describe("Interactive Feature: TaskForm", () => {
  it("should render all form fields and submit button", () => {
    render(<TaskForm onSubmit={jest.fn()} />);

    expect(screen.getByLabelText(/task title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/priority/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /create task/i })
    ).toBeInTheDocument();
  });

  it("should display a validation error when submitted with an empty title", async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn();

    render(<TaskForm onSubmit={handleSubmit} />);

    // Click submit without entering a title
    await user.click(screen.getByRole("button", { name: /create task/i }));

    const errorAlert = screen.getByRole("alert");
    expect(errorAlert).toHaveTextContent(/task title is required/i);
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it("should submit valid data and clear input field after successful submit", async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn();

    render(<TaskForm onSubmit={handleSubmit} />);

    const titleInput = screen.getByLabelText(/task title/i);
    const prioritySelect = screen.getByLabelText(/priority/i);

    // Type task title and select priority
    await user.type(titleInput, "Deploy to Staging");
    await user.selectOptions(prioritySelect, "HIGH");

    // Submit form
    await user.click(screen.getByRole("button", { name: /create task/i }));

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(handleSubmit).toHaveBeenCalledWith({
      title: "Deploy to Staging",
      priority: "HIGH",
    });

    // Verify input was cleared after submission
    expect(titleInput).toHaveValue("");
  });

  it("should disable submit button when isSubmitting is true", () => {
    render(<TaskForm onSubmit={jest.fn()} isSubmitting={true} />);

    const submitBtn = screen.getByRole("button", { name: /create task/i });
    expect(submitBtn).toBeDisabled();
  });
});
