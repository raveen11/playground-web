import { TaskService, Task } from "./taskService";

/**
 * =========================================================================
 * ARCHETYPE 5: ASYNC API & SERVICE LAYER TESTING
 * =========================================================================
 * Rules:
 * 1. Mock `global.fetch` or Axios instance to avoid real network requests in unit tests.
 * 2. Test successful response parsing (`mockResolvedValueOnce`).
 * 3. Test HTTP error handling (non-200 responses) and network rejections.
 * 4. Restore/clean up mocks after each test using `afterEach`.
 */

describe("Async Service: TaskService", () => {
  let service: TaskService;
  const mockFetch = jest.fn();

  beforeEach(() => {
    service = new TaskService("/api/tasks");
    global.fetch = mockFetch;
    mockFetch.mockClear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe("fetchTasks", () => {
    it("should return tasks array when HTTP response is 200 OK", async () => {
      const mockTasks: Task[] = [
        { id: "1", title: "Setup Jest", status: "DONE" },
        { id: "2", title: "Write Tests", status: "IN_PROGRESS" },
      ];

      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => mockTasks,
      });

      const result = await service.fetchTasks();

      expect(mockFetch).toHaveBeenCalledWith("/api/tasks", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      expect(result).toEqual(mockTasks);
      expect(result).toHaveLength(2);
    });

    it("should throw an error when API returns a non-OK status", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: "Internal Server Error",
      });

      await expect(service.fetchTasks()).rejects.toThrow(
        "Failed to fetch tasks: Internal Server Error"
      );
    });
  });

  describe("createTask", () => {
    it("should post new task and return created object", async () => {
      const newTask: Task = { id: "3", title: "Deploy App", status: "TODO" };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 201,
        json: async () => newTask,
      });

      const result = await service.createTask("Deploy App");

      expect(mockFetch).toHaveBeenCalledWith("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "Deploy App" }),
      });
      expect(result).toEqual(newTask);
    });
  });
});
