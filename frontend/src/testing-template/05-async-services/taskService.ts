export interface Task {
  id: string;
  title: string;
  status: "TODO" | "IN_PROGRESS" | "DONE";
}

export class TaskService {
  private baseUrl: string;

  constructor(baseUrl: string = "/api/tasks") {
    this.baseUrl = baseUrl;
  }

  async fetchTasks(): Promise<Task[]> {
    const response = await fetch(this.baseUrl, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch tasks: ${response.statusText}`);
    }

    return response.json();
  }

  async createTask(title: string): Promise<Task> {
    const response = await fetch(this.baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });

    if (!response.ok) {
      throw new Error("Failed to create task");
    }

    return response.json();
  }
}

export const taskService = new TaskService();
