# Enterprise Frontend Testing Playbook (Big Tech / FAANG Standards)

> A comprehensive reference guide for structuring, writing, and maintaining unit and integration tests across modern React & TypeScript applications.

---

## Table of Contents
1. [What is Tested in Big Renowned Companies](#1-what-is-tested-in-big-renowned-companies)
2. [How It Is Tested (The Core Philosophies)](#2-how-it-is-tested-the-core-philosophies)
3. [Test Folder & Architecture Structure](#3-test-folder--architecture-structure)
4. [Testing Reusable Atoms vs. Parent Features (Mocking Rules)](#4-testing-reusable-atoms-vs-parent-features-mocking-rules)
5. [Archetype-by-Archetype Testing Rules & Implementation](#5-archetype-by-archetype-testing-rules--implementation)
6. [Summary Checklist & Cheatsheet](#6-summary-checklist--cheatsheet)

---

## 1. What is Tested in Big Renowned Companies

Top engineering teams (Meta, Stripe, Airbnb, Vercel) adhere to the **Testing Trophy** model:

```
          /\
         /  \        End-to-End (Playwright / Cypress) — ~10%
        /----\       (Critical user revenue paths: checkout, signup, payment)
       /      \      
      /--------\     Integration Tests (React Testing Library) — ~60%
     /          \    (Forms, multi-component flows, API hooks, state changes)
    /------------\   
   /              \  Unit Tests (Jest / Vitest) — ~30%
  /________________\ (Math utils, data formatters, custom hooks, atomic components)
```

### ✅ What Big Tech Always Tests:
* **Critical User Paths & Business Logic**: Authentication, checkout flows, permissions/RBAC, form validations, calculations.
* **State Transitions & Edge Cases**: Loading states (`aria-busy`, spinners), empty states, error fallbacks (`role="alert"`), network timeouts, offline mode.
* **Accessibility (a11y)**: Accessible query roles (`role="button"`, `role="dialog"`, `aria-expanded`, `aria-label`), keyboard navigation.
* **API Integration & Failure Handling**: Ensuring proper recovery (e.g. retry buttons) when a 4xx/5xx HTTP error is returned.
* **Regressions**: Every reported production bug gets a reproducing failing test written before the fix is merged.

### ❌ What Big Tech Never Tests:
* **Third-party library internals**: Do not test if `lodash.debounce` debounces or if `axios` works. Test your application's behavior.
* **CSS / Tailwind class names directly**: Never do `expect(el).toHaveClass('p-4')` unless visual styling is an explicit contractual requirement.
* **Component internal state variables**: Never inspect `wrapper.state('isOpen')`. Inspect whether the modal or element is rendered in the DOM.

---

## 2. How It Is Tested (The Core Philosophies)

### 1. User-Centric Testing
> *"The more your tests resemble the way your software is used, the more confidence they can give you."* — Kent C. Dodds

* **Query by Accessibility Role**:
  * ✅ `screen.getByRole('button', { name: /create task/i })`
  * ❌ `container.querySelector('.btn-primary')`
* **Simulate realistic user events**:
  * Use `@testing-library/user-event` instead of `fireEvent` to trigger full browser event sequences (focus, blur, keydown, keyup).

### 2. Network Layer Mocking
* Tests in CI do not make real HTTP calls to the backend.
* API layers are mocked using **Mock Service Worker (MSW)** or typed mock services (`mockResolvedValueOnce`).

### 3. Deterministic Timers & Clocks
* Time-dependent code (intervals, delays, debounce) uses `jest.useFakeTimers()` to avoid flaky race conditions.

---

## 3. Test Folder & Architecture Structure

Enterprise codebases universally adopt **Co-location** (keeping test files immediately next to the code they verify):

```
src/
├── features/
│   ├── kanban/
│   │   ├── components/
│   │   │   ├── KanbanBoard.tsx
│   │   │   ├── KanbanBoard.test.tsx      <-- Co-located with component
│   │   │   ├── Column.tsx
│   │   │   └── Column.test.tsx
│   │   ├── hooks/
│   │   │   ├── useKanbanSync.ts
│   │   │   └── useKanbanSync.test.ts     <-- Co-located with hook
│   │   ├── services/
│   │   │   ├── kanbanApi.ts
│   │   │   └── kanbanApi.test.ts
│   │   └── types.ts
│   └── auth/
│       ├── LoginForm.tsx
│       └── LoginForm.test.tsx
├── shared/                               <-- Reusable design system / atoms
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.test.tsx
│   │   │   └── Button.stories.tsx
│   │   └── Table/
│   │       ├── DataTable.tsx
│   │       └── DataTable.test.tsx
│   └── utils/
│       ├── formatters.ts
│       └── formatters.test.ts
```

### Why Co-location?
1. **Zero Orphaned Tests**: When deleting or refactoring a feature, tests are never left behind.
2. **Clear Ownership**: Code reviews immediately show if a component change includes its corresponding test update.
3. **Speed**: Developers don't jump across distant directory trees to find a test.

---

## 4. Testing Reusable Atoms vs. Parent Features (Mocking Rules)

| Layer | Where Tested | How Tested | Mocked in Parent Tests? |
| :--- | :--- | :--- | :--- |
| **Atomic UI (`Button`, `Input`, `Badge`)** | In `Button.test.tsx` | All variants, disabled states, loading spinners, click handlers. | ❌ **No**. Let the real atom render in parent tests. Parent tests simply click it (`user.click(screen.getByRole('button'))`). |
| **Complex Widget (`DataTable`, `Chart`, `Canvas`)** | In `DataTable.test.tsx` | Sorting, pagination, empty rows, selection logic. | ✅ **Yes (if heavy)**. Mock with a lightweight test dummy in parent feature tests to isolate parent logic. |
| **Custom Hooks (`useToggle`, `useCounter`)** | In `useCounter.test.ts` | State transitions using `renderHook` and `act`. | ❌ **No**. When used in a component, test the component's visible outcome, not the hook. |

### The Golden Rule of Parent-Child Testing Boundary
* **The Child's test file** verifies *internal implementation, styles, and edge cases*.
* **The Parent's test file** verifies *the contract & workflow* (e.g., *"When button X is clicked, does form Y dispatch payload Z?"*).

---

## 5. Archetype-by-Archetype Testing Rules & Implementation

This workspace includes executable reference examples for each archetype under `src/testing-template/`:

### Archetype 1: Pure Utility Functions (`01-utils`)
* **Location**: `src/testing-template/01-utils/formatters.test.ts`
* **Rules**:
  1. Test happy paths (standard input).
  2. Test edge cases (empty strings, zero, negative numbers, undefined/null).
  3. Test boundary values (e.g. `length === maxLength`, `length === maxLength + 1`).

### Archetype 2: Custom React Hooks (`02-hooks`)
* **Location**: `src/testing-template/02-hooks/useCounter.test.ts` & `useToggle.test.ts`
* **Rules**:
  1. Use `renderHook(() => useHook())` to execute the hook.
  2. Always wrap state-modifying actions in `act(() => { ... })`.
  3. Test initial return values, state transitions, constraints, and resets.

### Archetype 3: Reusable UI Atoms (`03-ui-atoms`)
* **Location**: `src/testing-template/03-ui-atoms/Button.test.tsx`
* **Rules**:
  1. Query by accessible role (e.g., `getByRole('button', { name: /submit/i })`).
  2. Simulate clicks with `@testing-library/user-event` rather than `fireEvent`.
  3. Verify variant classes, loading state (`aria-busy`), and disabled behavior.
  4. Ensure click handlers are NOT triggered when disabled or loading.

### Archetype 4: Interactive Forms & Feature Components (`04-interactive-forms`)
* **Location**: `src/testing-template/04-interactive-forms/TaskForm.test.tsx`
* **Rules**:
  1. Test validation error states (trigger invalid submit and assert `role="alert"`).
  2. Test user typing into input fields.
  3. Test successful submission with exact payload.
  4. **Do NOT** re-test Button's internal styling here; test the form contract!

### Archetype 5: Async API & Service Layers (`05-async-services`)
* **Location**: `src/testing-template/05-async-services/taskService.test.ts`
* **Rules**:
  1. Mock `global.fetch` or Axios to avoid real network requests in unit tests.
  2. Test successful response parsing (`mockResolvedValueOnce`).
  3. Test HTTP error handling (non-200 responses) and network rejections.
  4. Restore/clean up mocks after each test using `afterEach`.

### Archetype 6: Mocking Complex Child Components (`06-mocking-components`)
* **Location**: `src/testing-template/06-mocking-components/UserDashboard.test.tsx`
* **Rules**:
  1. Use `jest.mock('./DataTable', ...)` to replace heavy child components with simple test stubs.
  2. Ensure mock stubs trigger parent callbacks (like `onRowSelect`) when clicked.
  3. Verify the parent updates its state and renders proper banners/actions.

### Archetype 7: Async Data Fetching in UI (`07-async-components`)
* **Location**: `src/testing-template/07-async-components/TaskList.test.tsx`
* **Rules**:
  1. Mock the API/service dependency.
  2. Use `findBy*` queries (or `waitFor`) to wait for asynchronous state changes.
  3. Test the initial Loading state (`role="status"`).
  4. Test the Success state with rendered data.
  5. Test the Error fallback (`role="alert"`) and Retry recovery button.

---

## 6. Summary Checklist & Cheatsheet

| Scenario | Primary Tool | Best Query Strategy |
| :--- | :--- | :--- |
| **Buttons & Links** | `userEvent.click()` | `screen.getByRole('button', { name: /save/i })` |
| **Inputs & Textareas** | `userEvent.type()` | `screen.getByLabelText(/email address/i)` |
| **Alerts & Errors** | `expect().toBeInTheDocument()` | `screen.getByRole('alert')` |
| **Loading Indicators** | `expect().toBeInTheDocument()` | `screen.getByRole('status')` |
| **Async Element Appearance** | `await screen.findBy*()` | `await screen.findByText(/welcome back/i)` |
| **Disappearance of Element** | `expect().not.toBeInTheDocument()` | `expect(screen.queryByText(/loading/i)).not.toBeInTheDocument()` |
| **Hook State Updates** | `act(() => { ... })` | `expect(result.current.value).toBe(...)` |
