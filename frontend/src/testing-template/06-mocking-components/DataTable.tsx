import React from "react";

export interface Column<T> {
  key: keyof T;
  header: string;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  onRowSelect?: (item: T) => void;
  isLoading?: boolean;
}

/**
 * A reusable, complex table component that might contain pagination, sorting,
 * virtual scrolling, or heavy third-party rendering.
 */
export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  onRowSelect,
  isLoading = false,
}: DataTableProps<T>) {
  if (isLoading) {
    return <div data-testid="table-spinner">Loading table data...</div>;
  }

  if (data.length === 0) {
    return <div data-testid="table-empty">No data available</div>;
  }

  return (
    <table className="min-w-full border" aria-label="Data Table">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={String(col.key)} className="border p-2 text-left">
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr
            key={item.id}
            onClick={() => onRowSelect?.(item)}
            className="cursor-pointer hover:bg-gray-100"
            data-testid={`table-row-${item.id}`}
          >
            {columns.map((col) => (
              <td key={String(col.key)} className="border p-2">
                {String(item[col.key] ?? "")}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
