# 📖 Complete Frontend Testing Keywords & API Glossary

This dictionary explains every major keyword, method, and concept used in modern **Jest** and **React Testing Library (RTL)** testing suites.

---

## 📑 Quick Index
1. [Test Suite Organization & Lifecycle](#1-test-suite-organization--lifecycle)
2. [React Testing Library Core Functions](#2-react-testing-library-core-functions)
3. [RTL Query Methods (getBy vs queryBy vs findBy)](#3-rtl-query-methods-getby-vs-queryby-vs-findby)
4. [User Event Simulation](#4-user-event-simulation)
5. [Async Utilities](#5-async-utilities)
6. [Mocks, Spies & Stubs](#6-mocks-spies--stubs)
7. [Jest & Jest-DOM Matchers (Assertions)](#7-jest--jest-dom-matchers-assertions)

---

## 1. Test Suite Organization & Lifecycle

| Keyword | What it Does | Why & When to Use It | Example Snippet |
| :--- | :--- | :--- | :--- |
| `describe(name, fn)` | Groups related test cases into a logical suite block. | Structures test files cleanly; allows nested scopes and scoped lifecycle hooks. | `describe('Button Component', () => { ... });` |
| `test(name, fn)` / `it(name, fn)` | Declares an individual test case. `it` is an alias for `test`. | Defines the unit requirement being verified. | `it('calls onClick when clicked', () => { ... });` |
| `beforeAll(fn)` | Runs once **before any test** in the current block executes. | Set up expensive resources or global mock servers (e.g. MSW server start). | `beforeAll(() => server.listen());` |
| `afterAll(fn)` | Runs once **after all tests** in the current block finish. | Clean up global resources, reset global environment variables. | `afterAll(() => server.close());` |
| `beforeEach(fn)` | Runs **before every single test** (`it`/`test`). | Reset mock function call counters, initialize fresh data fixtures. | `beforeEach(() => { jest.clearAllMocks(); });` |
| `afterEach(fn)` | Runs **after every single test**. | Clear timers, restore spied methods to prevent test pollution. | `afterEach(() => { jest.restoreAllMocks(); });` |

---

## 2. React Testing Library Core Functions

| Keyword | What it Does | Why & When to Use It | Example Snippet |
| :--- | :--- | :--- | :--- |
| `render(ui)` | Mounts a React component into a virtual JSDOM container. | Essential starting step to test any React UI component. | `const { container } = render(<Button label="Save" />);` |
| `screen` | Global object providing query methods bound to `document.body`. | Preferred way to query elements over destructuring `render()`. | `screen.getByRole('button', { name: /save/i })` |
| `renderHook(hookFn)` | Renders a custom React Hook inside a lightweight test component. | Tests custom hooks (`useCounter`, `useToggle`) without creating dummy UI. | `const { result } = renderHook(() => useCounter(5));` |
| `act(callback)` | Ensures all React state updates and effects are flushed before assertions. | Required when triggering state updates outside standard RTL helpers. | `act(() => { result.current.increment(); });` |
| `cleanup()` | Unmounts React trees that were mounted with `render`. | RTL calls this automatically after each test; keeps DOM clean. | `afterEach(cleanup);` *(usually automatic)* |

---

## 3. RTL Query Methods (getBy vs queryBy vs findBy)

RTL provides 3 search prefixes combined with search criteria:

### The Query Prefix Matrix:
| Prefix | Returns | If Element Not Found | If Multiple Found | Primary Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **`getBy...`** | Single Element | ❌ **Throws Error immediately** | ❌ **Throws Error** | When you expect the element to **already exist synchronously** in DOM. |
| **`queryBy...`** | Single Element or `null` | Returns `null` (No Error) | ❌ **Throws Error** | To assert that an element **is NOT present** (`toBeNull()`). |
| **`findBy...`** | `Promise<Element>` | ❌ **Throws Error after timeout** | ❌ **Throws Error** | When element appears **asynchronously** after API/timer. |
| **`getAllBy...`** / `queryAllBy...` / `findAllBy...` | Array of Elements | Throws (getBy/findBy) or `[]` (queryBy) | Returns all matches | When multiple elements match (e.g. list of cards). |

### Query Type Priority (Order of Preference):
1. 🥇 **`*ByRole`** (e.g., `screen.getByRole('button', { name: /submit/i })`) - Highest priority; accessible to screen readers.
2. 🥈 **`*ByLabelText`** (e.g., `screen.getByLabelText(/email address/i)`) - Best for form fields with `<label>`.
3. 🥉 **`*ByPlaceholderText`** - Good for inputs without visible labels.
4. 4️⃣ **`*ByText`** (e.g., `screen.getByText(/terms of service/i)`) - Good for non-interactive text content.
5. 5️⃣ **`*ByTestId`** (e.g., `screen.getByTestId('custom-canvas')`) - Last resort escape hatch for elements lacking accessible roles.

---

## 4. User Event Simulation

| Keyword | What it Does | Why & When to Use It | Example Snippet |
| :--- | :--- | :--- | :--- |
| `userEvent.setup()` | Initializes a realistic user interaction session. | Sets up event loop simulation; call at top of test case. | `const user = userEvent.setup();` |
| `user.click(el)` | Dispatches full mouse event chain (`pointerover`, `mousedown`, `focus`, `mouseup`, `click`). | Simulates realistic button, link, or checkbox clicks. | `await user.click(screen.getByRole('button'));` |
| `user.type(el, text)` | Simulates typing character-by-character with realistic key events. | Best way to test input change handlers and validation rules. | `await user.type(screen.getByRole('textbox'), 'admin@domain.com');` |
| `user.clear(el)` | Selects all text in an input and deletes it. | Clears existing input value before typing new content. | `await user.clear(screen.getByRole('textbox'));` |
| `fireEvent.*` | Dispatches single raw DOM events synchronously (`fireEvent.click`). | Legacy method. Prefer `userEvent` because `fireEvent` does not simulate full browser behavior. | `fireEvent.change(input, { target: { value: 'x' } });` |

---

## 5. Async Utilities

| Keyword | What it Does | Why & When to Use It | Example Snippet |
| :--- | :--- | :--- | :--- |
| `waitFor(assertionFn)` | Periodically reruns the assertion function until it passes or times out (default 1000ms). | Waiting for side effects, state updates, or DOM mutations to complete. | `await waitFor(() => expect(screen.getByText('Success')).toBeInTheDocument());` |
| `waitForElementToBeRemoved(elOrFn)` | Waits until an element disappears from the DOM. | Testing that loading spinners or skeletons disappear once data loads. | `await waitForElementToBeRemoved(() => screen.queryByText(/loading/i));` |

---

## 6. Mocks, Spies & Stubs

| Keyword | What it Does | Why & When to Use It | Example Snippet |
| :--- | :--- | :--- | :--- |
| `jest.fn()` | Creates a mock function that tracks invocations, arguments, and return values. | Passing mock callbacks (like `onClick`, `onSubmit`) to verify they are called. | `const handleClick = jest.fn();` |
| `jest.mock(path)` | Replaces an entire module/file with an auto-mocked or factory version. | Mocking API modules, third-party libraries, or Next.js navigation. | `jest.mock('next/navigation', () => ({ useRouter: () => ({ push: jest.fn() }) }));` |
| `jest.spyOn(object, method)` | Wraps an existing method on an object to monitor calls without replacing implementation. | Spying on `console.error`, `window.alert`, or `localStorage.getItem`. | `const spy = jest.spyOn(console, 'error').mockImplementation();` |
| `mockReturnValue(val)` | Configures mock function to return a specific synchronous value. | Providing static return data for mocked utility functions. | `mockFn.mockReturnValue('mock-id-123');` |
| `mockResolvedValue(val)` | Configures mock function to return a Promise that resolves to `val`. | Mocking async API responses and network requests. | `mockFetch.mockResolvedValue({ status: 200, json: async () => ({ id: 1 }) });` |
| `mockRejectedValue(err)` | Configures mock function to return a Promise that rejects with `err`. | Testing API failure handling and UI error alert messages. | `mockFetch.mockRejectedValue(new Error('Network Failed'));` |
| `mockClear()` | Clears call history and instances on the mock function. | Run between tests to reset counts without removing implementation. | `handleClick.mockClear();` |
| `mockReset()` | Clears history AND removes custom mock implementation (resets to `undefined`). | Full reset of the mock function. | `mockFn.mockReset();` |
| `mockRestore()` | Restores original implementation (only works on `jest.spyOn`). | Clean up spies after tests so other tests use real implementation. | `spy.mockRestore();` |

---

## 7. Jest & Jest-DOM Matchers (Assertions)

### Value & Primitive Matchers (Jest core):
| Matcher | Description | Example |
| :--- | :--- | :--- |
| `toBe(value)` | Strict referential/primitive equality (`===`). | `expect(sum(2, 3)).toBe(5);` |
| `toEqual(value)` | Deep equality check for objects and arrays. | `expect(getUser()).toEqual({ id: 1, name: 'Alice' });` |
| `toStrictEqual(value)` | Deep equality check including `undefined` keys and prototype checks. | `expect(res).toStrictEqual({ a: 1 });` |
| `toBeTruthy()` / `toBeFalsy()` | Checks if value evaluates to boolean true or false. | `expect(isReady).toBeTruthy();` |
| `toBeNull()` / `toBeUndefined()` | Checks for explicit `null` or `undefined`. | `expect(error).toBeNull();` |
| `toThrow(message?)` | Asserts that calling the wrapped function throws an error. | `expect(() => parse('')).toThrow('Empty string');` |

### Function Call Matchers (Jest core):
| Matcher | Description | Example |
| :--- | :--- | :--- |
| `toHaveBeenCalled()` | Asserts mock function was called at least once. | `expect(onClick).toHaveBeenCalled();` |
| `toHaveBeenCalledTimes(n)` | Asserts mock function was called exactly `n` times. | `expect(onClick).toHaveBeenCalledTimes(1);` |
| `toHaveBeenCalledWith(...args)` | Asserts mock function was called with specific arguments. | `expect(onSubmit).toHaveBeenCalledWith({ title: 'New Task' });` |

### DOM Matchers (`@testing-library/jest-dom`):
| Matcher | Description | Example |
| :--- | :--- | :--- |
| `toBeInTheDocument()` | Asserts element exists in the DOM hierarchy. | `expect(screen.getByText('Hello')).toBeInTheDocument();` |
| `toBeVisible()` | Asserts element is in DOM AND not hidden (`display: none`, `opacity: 0`, `hidden`). | `expect(modal).toBeVisible();` |
| `toBeDisabled()` / `toBeEnabled()` | Asserts form element is disabled or enabled. | `expect(submitButton).toBeDisabled();` |
| `toHaveValue(val)` | Asserts input/textarea has specific current value. | `expect(input).toHaveValue('My Title');` |
| `toHaveTextContent(text)` | Asserts element contains specified text content. | `expect(badge).toHaveTextContent('High Priority');` |
| `toHaveAttribute(attr, val?)` | Asserts element possesses a specific HTML attribute. | `expect(link).toHaveAttribute('href', '/dashboard');` |
| `toHaveClass(className)` | Asserts element has a specific CSS class name. | `expect(btn).toHaveClass('btn-primary');` |
