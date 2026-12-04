import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { UserDashboard, User } from "./UserDashboard";
import { DataTableProps } from "./DataTable";

/**
 * =========================================================================
 * ARCHETYPE 6: MOCKING CHILD / REUSABLE COMPLEX COMPONENTS
 * =========================================================================
 * When to use:
 * 1. The child component (e.g. DataTable, AG Grid, Modal, Chart) is complex or heavy.
 * 2. In parent unit tests, we only want to test parent logic (state, callbacks, triggers),
 *    NOT the internal rendering or 50 edge-cases of the table itself.
 * 
 * Rules:
 * 1. Use `jest.mock('./DataTable', ...)` to replace the child with a lightweight stub.
 * 2. Ensure your mock stub triggers the callbacks (like `onRowSelect`) when clicked.
 * 3. Test that the parent passes the expected props and handles emitted callbacks.
 */

// Step 1: Mock the DataTable component
jest.mock("./DataTable", () => ({
  DataTable: ({ data, onRowSelect }: DataTableProps<User>) => (
    <div data-testid="mock-data-table">
      {data.map((user) => (
        <button
          key={user.id}
          data-testid={`mock-row-${user.id}`}
          onClick={() => onRowSelect?.(user)}
        >
          {user.name}
        </button>
      ))}
    </div>
  ),
}));

describe("Parent Feature with Mocked Child: UserDashboard", () => {
  const mockUsers: User[] = [
    { id: "1", name: "Alice Smith", email: "alice@example.com", role: "Admin" },
    { id: "2", name: "Bob Jones", email: "bob@example.com", role: "Member" },
  ];

  it("should render mock table with correct user items", () => {
    render(<UserDashboard users={mockUsers} />);

    // Assert that the mocked table rendered with our items
    expect(screen.getByTestId("mock-data-table")).toBeInTheDocument();
    expect(screen.getByTestId("mock-row-1")).toHaveTextContent("Alice Smith");
    expect(screen.getByTestId("mock-row-2")).toHaveTextContent("Bob Jones");
  });

  it("should update parent state when child table triggers onRowSelect", async () => {
    const user = userEvent.setup();
    render(<UserDashboard users={mockUsers} />);

    // Initially, no user is selected
    expect(screen.queryByTestId("selected-banner")).not.toBeInTheDocument();

    // Click row 1 from the mocked table
    await user.click(screen.getByTestId("mock-row-1"));

    // Parent UI should now display the selection banner
    const banner = screen.getByTestId("selected-banner");
    expect(banner).toBeInTheDocument();
    expect(banner).toHaveTextContent(/Alice Smith/i);
    expect(banner).toHaveTextContent(/alice@example.com/i);
  });

  it("should trigger onDeleteUser and clear selection when delete button is clicked", async () => {
    const user = userEvent.setup();
    const handleDelete = jest.fn();

    render(<UserDashboard users={mockUsers} onDeleteUser={handleDelete} />);

    // Select row 2
    await user.click(screen.getByTestId("mock-row-2"));

    // Click delete button inside the parent banner
    const deleteButton = screen.getByRole("button", { name: /delete selected user/i });
    await user.click(deleteButton);

    // Assert onDeleteUser was called with the user's ID
    expect(handleDelete).toHaveBeenCalledTimes(1);
    expect(handleDelete).toHaveBeenCalledWith("2");

    // Banner should be cleared
    expect(screen.queryByTestId("selected-banner")).not.toBeInTheDocument();
  });
});
