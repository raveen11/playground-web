import React, { useState } from "react";
import { Button } from "../03-ui-atoms/Button";

export interface TaskFormData {
  title: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
}

export interface TaskFormProps {
  onSubmit: (data: TaskFormData) => Promise<void> | void;
  isSubmitting?: boolean;
}

export const TaskForm: React.FC<TaskFormProps> = ({
  onSubmit,
  isSubmitting = false,
}) => {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<"LOW" | "MEDIUM" | "HIGH">("MEDIUM");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMessage("Task title is required");
      return;
    }

    setErrorMessage(null);
    await onSubmit({ title: title.trim(), priority });
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white rounded shadow-sm">
      <div className="mb-4">
        <label htmlFor="task-title" className="block text-sm font-medium text-gray-700">
          Task Title
        </label>
        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
        />
        {errorMessage && (
          <p role="alert" className="mt-1 text-sm text-red-600">
            {errorMessage}
          </p>
        )}
      </div>

      <div className="mb-4">
        <label htmlFor="task-priority" className="block text-sm font-medium text-gray-700">
          Priority
        </label>
        <select
          id="task-priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value as "LOW" | "MEDIUM" | "HIGH")}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
        >
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
      </div>

      <Button type="submit" isLoading={isSubmitting}>
        Create Task
      </Button>
    </form>
  );
};
