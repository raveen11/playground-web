import React, { useCallback, useEffect, useState } from "react";
import { Task, TaskService } from "../05-async-services/taskService";

interface TaskListProps {
  service: TaskService;
}

export function TaskList({ service }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await service.fetchTasks();
      setTasks(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, [service]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  if (loading) {
    return <div role="status">Loading tasks...</div>;
  }

  if (error) {
    return (
      <div role="alert" className="text-red-600">
        <p>{error}</p>
        <button onClick={loadTasks} className="px-3 py-1 bg-gray-200 rounded">
          Retry
        </button>
      </div>
    );
  }

  if (tasks.length === 0) {
    return <p>No tasks found.</p>;
  }

  return (
    <div>
      <h2 className="text-lg font-bold">Your Tasks</h2>
      <ul aria-label="Task List">
        {tasks.map((task) => (
          <li key={task.id} className="py-1 border-b">
            <span>{task.title}</span> - <em>{task.status}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}
