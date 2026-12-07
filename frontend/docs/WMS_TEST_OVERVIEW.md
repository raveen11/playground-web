Verdict
This repo has a solid, layered Jest + RTL pattern for Helix CRUD features, but it is not industrial-grade quality gates yet: no enforced coverage, heavy mocking, many shallow page tests, and “only test what you just created” as policy. That is intentional velocity — not full industry maturity.

What this project actually does
Layer	Pattern	Approx ratio
Services
Mock axiosInstance; assert URL + payload + success/error
~50 / 142 (~35%)
Hooks
Mock RQ / RHF / router / toast / services; assert shape + onSuccess/onError
~168 / 666 (~25%)
Features UI
Mock hooks + heavy children; assert render / data-testid / wiring
~292 / 1008 (~29%)
Pages
Often “component exists + metadata title + mocked child renders”
~261 files (often low value)
Lib/utils
Real pure-function tests (best signal here)
~27 / 164 (~16%)
Schema/Zod
Almost none
~1
Stack: Jest 30 + jsdom + Testing Library + jest-dom. Global mocks in jest.setup.ts. Tests live under __tests__/ mirroring src/. Skill rule: only generate tests for files created in that feature.

Gates today:

commit-msg → pnpm test (full suite on commit)
pre-push → typecheck + build (no tests)
collectCoverage: false — no coverage number, no threshold
Universal / industrial unit-test rules (what “good” means)
FIRST

Fast, Isolated, Repeatable, Self-validating, Timely
AAA

Arrange → Act → Assert (one behavior per test)
Testing Trophy (Kent C. Dodds) — frontend industry default

Static (TS/lint) — you already lean hard on this
Unit — pure logic, mappers, hooks with real behavior
Integration — component + hook + form with fewer mocks
E2E — few, critical flows
What to test (risk-based, not 100% lines)

Business rules, mappers, validators, payload builders
Mutation side effects (toast, navigate, cache invalidate)
Error / edge paths that break users
Shared utils reused everywhere
What not to chase

Thin wrappers, types-only files, Shadcn primitives, layouts
Snapshot spam, “renders without crashing” only
Testing implementation details of React Query / RHF internals
Coverage (industry norms for apps like this)

Global line % is a lagging indicator, not a goal by itself
Typical mature product targets: ~70–80% statements on owned business code, with stricter thresholds on services/, lib/, critical hooks
Not everything in src/ — you already exclude ui/, schema/, interface/ (reasonable)
Diff: this project vs universal practice
Topic	Helix (here)	Universal good practice
Scope
New-feature-only tests
Risk-based + regression for changed code
Coverage
Off, no gate
Report + threshold on critical paths
UI interaction
Mostly fireEvent
Prefer @testing-library/user-event
Queries
Heavy data-testid
Prefer role/label; testid for non-semantic only
Mocking
Very deep (RQ/RHF often fully mocked)
Mock boundaries (HTTP); keep form/query real when testing behavior
Page tests
Many shallow “metadata + mock child”
Skip thin page.tsx or one smoke; put energy in feature/hook
HTTP
Direct axios mock
Often MSW for realistic API contracts
E2E
Not in package stack
Playwright/Cypress for 5–15 critical journeys
CI
Tests on commit-msg
Tests on PR CI + optional local; coverage on CI
Pure logic
Undervalued relative to page smoke
Highest ROI unit tests
What you do well already

Clear layer split (service → hook → UI)
No network in unit tests
Global cleanup + clearMocks
Service tests that assert endpoint + payload (real contract value)
Some strong lib/ tests (real logic, few mocks)
What is weak / missing

No coverage report or threshold
No user-event
No MSW / contract-level HTTP
No E2E layer
Over-mocking → many tests prove “mocks were called,” not “feature works”
Page smoke tests inflate count with little safety
Schemas barely tested (Zod is where validation bugs live)
Uneven historic coverage (~25–35% of services/hooks/features)
Policy = “don’t backfill” → debt accumulates on old critical paths (e.g. receipt hooks)
Does everything need to be tested?
No. Industrial rule: test cost must be lower than bug cost.

Must / high priority

Services (URL, body mapping, error normalize)
Pure utils / mappers / payload builders
Create/edit mutation hooks (success + API field errors + cancel nav)
Shared UI that encodes business rules (allocation, doors, complex forms)
Zod schemas with non-trivial rules
Should skip or keep ultra-thin

Thin App Router page.tsx (metadata only)
Pure presentational pass-through after hooks are tested
Generated / Shadcn components/ui
Types / interfaces / constants
Bare minimum (what to do next, ordered)
Add pnpm test:coverage and run it on CI/PR (keep local collectCoverage: false if suite is heavy).
Set thresholds only on owned logic, e.g.
src/services/** ≥ 70%
src/lib/** ≥ 80%
critical hooks folders ≥ 60%
do not force 80% on all of src/.
Stop adding empty page tests unless page has real logic.
For every new feature: service + create/edit hook + 1–2 UI behavior tests (happy + one error). That is your DoD.
Install @testing-library/user-event; use it for clicks/typing.
Prefer role/label queries; keep data-testid for icon-only / non-accessible nodes.
Backfill only hot paths when you touch them (receipt, location, allocation) — not mass-generate.
Add 5–10 Playwright journeys later (login → CRUD smoke for top modules).
Methodologies that fit this codebase
Given / When / Then in it names:
it("shows toast and navigates on create success")
Test behavior, not implementation — don’t assert “useMutation was called with X”; assert user-visible outcome or returned contract.
One reason to fail per test.
Arrange helpers (makePayload(), renderWithProviders()) — you partially do this.
Pyramid for Helix specifically
Unit: lib/ + service + schema
Integration: feature form with real RHF + mocked axios
E2E: few critical flows
Mutation testing mindset (even without Stryker): if you delete an if, does a test fail? If not, the test is theater.
Good practices checklist (adopt)
[ ] AAA + clear names
[ ] Mock HTTP boundary, not the whole React stack when testing form behavior
[ ] Assert payload shape that backend cares about
[ ] Cover success + validation/API error + cancel
[ ] No flaky timers without fake timers
[ ] Deterministic data (fixed ids/dates)
[ ] No snapshots unless UI contract is intentionally frozen
[ ] Coverage gate on services/lib; ignore ui/schema/types
[ ] Change-coupled tests: if you edit useCreateX, update that test
Bottom line
You are not missing “how to write a Jest describe” — the skill + LPN/location-type patterns are fine. You are missing industrialization: coverage gates, risk prioritization, less mock theater, user-realistic interactions, and a thin E2E layer.

Bare minimum bar for this monorepo: for each new feature → service + mutation hook (success/error) + one UI wiring/behavior test; no more shallow page tests; turn coverage on in CI for services/ + lib/ first.

If you want, I can next draft a concrete jest coverage threshold config + a “feature DoD” test template tailored to Helix (service/hook/UI) without changing product code.