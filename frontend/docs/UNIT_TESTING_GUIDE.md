# 🏆 Enterprise Frontend Unit Testing Guide & Blueprint

This document is an industry-grade guide, architectural standard, and presentation blueprint for frontend unit and component testing.

---

## 📑 Table of Contents
1. [What is Unit Testing in Frontend & Why Do We Test?](#1-what-is-unit-testing-in-frontend--why-do-we-test)
2. [The Frontend Testing Trophy](#2-the-frontend-testing-trophy)
3. [What Do We Actually Test in UI Components?](#3-what-do-we-actually-test-in-ui-components)
4. [Do We Need to Test Every Single Case? (The 100% Coverage Myth)](#4-do-we-need-to-test-every-single-case-the-100-coverage-myth)
5. [Managing Tests for Reusable Components vs Parent Consumers](#5-managing-tests-for-reusable-components-vs-parent-consumers)
6. [Industry Standard Global Folder & Directory Structure](#6-industry-standard-global-folder--directory-structure)
7. [The 5 Core Unit Testing Archetypes (Summary)](#7-the-5-core-unit-testing-archetypes-summary)

---

## 1. What is Unit Testing in Frontend & Why Do We Test?

### What is a Frontend "Unit"?
In backend systems, a unit is usually a function or method. In modern React frontend engineering, a **unit** can be:
- A **Pure Utility function** (math, date formatting, string normalization, array/object manipulation)
- A **Custom React Hook** (`useDebounce`, `useLocalStorage`, `useKanbanFilters`)
- An **Atomic Reusable UI Component** (`<Button />`, `<Modal />`, `<InputField />`)
- A **Stateful / Interactive Feature Component** (`<TaskCard />`, `<AuthForm />`)
- An **API / Service Client layer** (`kanbanService.ts`, `apiClient.ts`)

### Why Do We Write Frontend Unit Tests?
| Goal | Benefit |
| :--- | :--- |
| 🛡️ **Regression Prevention** | Confidently refactor UI components or update dependencies without breaking existing user flows. |
| ⚡ **Faster Feedback Loop** | Catch logic bugs in seconds locally or in CI before spinning up full end-to-end browser environments. |
| 📖 **Living Documentation** | A test suite acts as an executable specification explaining how a component/hook is meant to be used. |
| ♿ **Accessibility Enforcement** | Testing through accessible roles (`getByRole('button')`) enforces accessible HTML markup across the app. |
| 🧩 **Better Architecture** | Hard-to-test components often indicate tightly coupled code; testing encourages separation of concerns. |

---

## 2. The Frontend Testing Trophy

The industry follows **Kent C. Dodds' Testing Trophy** over the traditional pyramid:

```
            /  End-to-End  \      (Playwright / Cypress) -> Smoke tests for critical paths
           /  Integration   \    (RTL + Mocked APIs)   -> HIGHEST ROI: Connected components & flows
          /    Unit Tests    \   (Jest/Vitest)          -> High value for pure utils, hooks, atoms
         /  Static Analysis   \  (TypeScript, ESLint)   -> Free type-checking & linting
        -----------------------
```

> **Guiding Principle (React Testing Library):**  
> *"The more your tests resemble the way your software is used, the more confidence they can give you."*

---

## 3. What Do We Actually Test in UI Components?

### ✅ WHAT TO TEST:
1. **Render Correctness**: Does the element appear on screen with default and custom props?
2. **Prop Variants**: Does passing `variant="danger"` or `isLoading={true}` show the expected styling or spinner?
3. **User Interactions**: When a user clicks, types, or presses keys, are event handlers called with expected arguments?
4. **Conditional Rendering**: Does error text show when `error="Invalid email"` is passed? Does empty state render when `items = []`?
5. **Accessibility Roles**: Can buttons, inputs, headings, and dialogs be found by their standard ARIA roles (`button`, `textbox`, `dialog`)?
6. **Async State Transitions**: Does the component render a skeleton/spinner while loading, then switch to data or error messages?

### ❌ WHAT NOT TO TEST (Anti-Patterns):
- ❌ **Internal component state variables** (e.g., asserting `wrapper.state('isOpen') === true`).
- ❌ **Third-party library internals** (e.g., testing that React's `useState` actually updates state).
- ❌ **Exact CSS pixel measurements** (e.g., `expect(el).toHaveStyle('margin-top: 13.5px')`).
- ❌ **HTML tag names or raw classnames** (prefer role and text over `.btn-primary` or `div > p > span`).

---

## 4. Do We Need to Test Every Single Case? (The 100% Coverage Myth)

### The Answer: **No.**
Aiming for 100% code coverage leads to brittle, expensive-to-maintain tests with diminishing returns.

### The 80/20 Rule for Frontend:
- **Aim for 75%–85% branch coverage** on business-critical logic.
- **100% coverage** on pure utility functions, validation helpers, and custom hooks handling sensitive state.
- **Edge cases to prioritize**:
  - Empty states (`[]`, `null`, `undefined`)
  - Error states (network failure, validation errors, timeouts)
  - Boundary limits (0 items, 1 item, 1000 items, max string lengths)
  - Disabled / Loading states

---

## 5. Managing Tests for Reusable Components vs Parent Consumers

### Question: *Do we write unit tests for reusable components in every parent component that uses them?*
### Answer: **No. Follow the Single Responsibility Principle in Testing:**

1. **Test Reusable Components (e.g., `<Button />`, `<Modal />`) in Isolation**:
   - Write comprehensive tests for all variants (`primary`, `secondary`, `disabled`, `loading`, `onClick`, `aria-label`).
   
2. **Test Parent Consumers (e.g., `<KanbanBoard />`, `<LoginForm />`) at the Contract/Integration Level**:
   - Do **NOT** re-verify that the button changes hover color or renders an SVG icon.
   - **DO** verify that clicking the button inside the form triggers the form's submit action with the correct form data.

---

## 6. Industry Standard Global Folder & Directory Structure

Two structures are recognized as best practice. **Colocated Tests (Option A)** is the modern enterprise standard (used by Meta, Vercel, Stripe).

### Option A: Colocated Testing Structure (Recommended)
Tests live directly alongside the source file they verify:

```text
frontend/src/
├── components/
│   └── ui/
│       ├── Button.tsx
│       ├── Button.test.tsx           <-- Unit test for Button
│       ├── Input.tsx
│       └── Input.test.tsx            <-- Unit test for Input
├── features/
│   └── kanban/
│       ├── components/
│       │   ├── TaskCard.tsx
│       │   ├── TaskCard.test.tsx     <-- Component integration test
│       │   ├── Column.tsx
│       │   └── Column.test.tsx
│       ├── hooks/
│       │   ├── useKanbanBoard.ts
│       │   └── useKanbanBoard.test.ts <-- Hook unit test
│       └── services/
│           ├── kanbanApi.ts
│           └── kanbanApi.test.ts      <-- Service unit test
├── utils/
│   ├── formatters.ts
│   └── formatters.test.ts            <-- Pure function unit test
└── test/
    ├── setupTests.ts                 <-- Global Jest/RTL setup
    ├── test-utils.tsx                <-- Custom render with Providers (Theme, Auth, QueryClient)
    └── mocks/
        ├── handlers.ts               <-- MSW (Mock Service Worker) handlers
        └── server.ts
```

### Option B: Dedicated `__tests__` Folder Structure
```text
frontend/src/
├── components/
│   ├── Button.tsx
│   └── __tests__/
│       └── Button.test.tsx
```

---

## 7. The 5 Core Unit Testing Archetypes

In this template repository, we provide 5 runnable test blueprints located in `src/testing-template/`:

| Archetype | File | Key Techniques |
| :--- | :--- | :--- |
| **1. Pure Utilities** | `01-utils/formatters.test.ts` | Edge cases, boundaries, pure input/output assertions |
| **2. Custom Hooks** | `02-hooks/useCounter.test.ts` | `renderHook()`, `act()`, state transition assertions |
| **3. Reusable UI Atom** | `03-ui-atoms/Button.test.tsx` | `getByRole()`, `userEvent.click()`, `toBeDisabled()`, variants |
| **4. Interactive Form** | `04-interactive-forms/TaskForm.test.tsx` | `userEvent.type()`, validation errors, form submission mocks |
| **5. Async Service Layer** | `05-async-services/taskService.test.ts` | `global.fetch` mocking, `mockResolvedValueOnce`, error handling |
