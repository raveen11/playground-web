import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TaskList } from "./TaskList";
import { TaskService, Task } from "../05-async-services/taskService";

/**
 * =========================================================================
 * ARCHETYPE 7: ASYNC DATA FETCHING IN COMPONENTS (LOADING, SUCCESS, ERROR)
 * =========================================================================
 * Rules:
 * 1. Mock the API or service dependency (e.g. `mockService.fetchTasks`).
 * 2. Use `findBy*` queries (or `waitFor`) to wait for asynchronous state changes.
 * 3. Test the initial Loading state (`role="status"`).
 * 4. Test the Success state with rendered data.
 * 5. Test the Error fallback (`role="alert"`) and Retry recovery button.
 */

describe("Async Feature Component: TaskList", () => {
  let mockService: jest.Mocked<TaskService>;

  beforeEach(() => {
    mockService = {
      baseUrl: "/api/tasks",
      fetchTasks: jest.fn(),
      createTask: jest.fn(),
    } as unknown as jest.Mocked<TaskService>;
  });

  it("should show loading spinner initially, then render task items", async () => {
    const fakeTasks: Task[] = [
      { id: "101", title: "Review PR #42", status: "TODO" },
      { id: "102", title: "Write E2E Tests", status: "DONE" },
    ];

    mockService.fetchTasks.mockResolvedValueOnce(fakeTasks);

    render(<TaskList service={mockService} />);

    // 1. Loading state should be immediately visible
    expect(screen.getByRole("status")).toHaveTextContent(/loading tasks/i);

    // 2. Wait for async data to resolve and render into the DOM
    const taskItem1 = await screen.findByText("Review PR #42");
    const taskItem2 = await screen.findByText("Write E2E Tests");

    expect(taskItem1).toBeInTheDocument();
    expect(taskItem2).toBeInTheDocument();

    // 3. Loading spinner should be gone
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("should display empty state when API returns empty list", async () => {
    mockService.fetchTasks.mockResolvedValueOnce([]);

    render(<TaskList service={mockService} />);

    const emptyMessage = await screen.findByText(/no tasks found/i);
    expect(emptyMessage).toBeInTheDocument();
  });

  it("should display error alert when fetch fails and recover on retry click", async () => {
    const user = userEvent.setup();

    // 1st call fails
    mockService.fetchTasks.mockRejectedValueOnce(new Error("Network Timeout"));

    render(<TaskList service={mockService} />);

    // Wait for error alert to appear
    const alertBox = await screen.findByRole("alert");
    expect(alertBox).toHaveTextContent(/network timeout/i);

    // 2nd call (Retry) succeeds
    mockService.fetchTasks.mockResolvedValueOnce([
      { id: "103", title: "Recovered Task", status: "TODO" },
    ]);

    const retryButton = screen.getByRole("button", { name: /retry/i });
    await user.click(retryButton);

    // Assert recovery
    expect(await screen.findByText("Recovered Task")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
