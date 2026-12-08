# OrangeHRM Playwright QA Automation Portfolio

This repository is retained as a static QA automation portfolio example for OrangeHRM. It preserves 23 authored Playwright scenarios and their assertions, independently reviewed at source level, along with manual test cases, exploratory findings, and historical cross-browser results. Live execution is intentionally disabled by design.

---

## Tech Stack

- Playwright
- TypeScript
- Node.js
- GitHub Actions
- Chromium, Firefox, and WebKit
- Manual exploratory testing
- Risk-based test design

---

## Test Automation Architecture

The project uses a feature-based test structure.

```text
tests/
├── login.spec.ts
├── admin.spec.ts
├── pim.spec.ts
├── leave.spec.ts
└── helpers.ts
```

Each specification covers one product area, while repeated workflows such as authentication, navigation, field scoping, dropdown interaction, and response synchronization are kept in shared helpers.

This keeps the tests readable and maintainable without introducing unnecessary Page Object Model abstraction for a portfolio-sized project.

---

## Features

- Covers Login and Session, Admin User Management, PIM Employee List, and Leave List workflows
- Uses accessible user-facing locators and scoped OrangeHRM component selectors
- Retains Chromium, Firefox, and WebKit project definitions
- Designs scenarios for mutable shared-demo data without creating, modifying, or deleting records
- Synchronizes dynamic searches with the related application responses before validating the UI
- Uses reusable helpers for authentication, navigation, dropdowns, table columns, and response parsing
- Defines offline scenario discovery and TypeScript type checking
- Documents test design, exploration, locator decisions, risks, traceability, and execution results

---

## Test Coverage

The authored scenarios describe the main read-only OrangeHRM workflows selected during exploratory testing.

### Login and Session

- Login Page element validation
- Login with valid credentials
- Authenticated session persistence after refresh
- Logout validation
- Protected-page access validation after logout

### Admin User Management

- System Users Page visibility
- Username filtering
- User-role filtering
- User-status filtering
- Empty-result validation for a non-existing username
- Resetting System Users search criteria

### PIM Employee List

- Employee List Page visibility
- Employee ID filtering
- Employment-status filtering using current environment data
- Empty-result validation for a non-existing employee ID
- Employee Name autocomplete validation
- Resetting Employee List search criteria
- Pagination navigation when multiple result pages are available

### Leave List

- Leave List Page visibility and default filters
- Required leave-status validation
- Leave-status filtering when matching shared data is available
- Empty-result validation for a status without matching records
- Restoring default Leave List filters with Reset

### Manual-Only Coverage

- Employee ID column sorting remains manual because an exact stable sort rule could not be confirmed reliably in the changing public dataset.

### Coverage Summary

| Area | Automated Scenarios |
|---|---:|
| Login and Session | 5 |
| Admin User Management | 6 |
| PIM Employee List | 7 |
| Leave List | 5 |
| **Automated Total** | **23** |

```text
23 automated scenarios
24 documented manual test cases
69 configured instances across three browser projects
```

---

## Locator Strategy

The test suite uses stable and readable selectors.

- Prefer accessible roles, names, and visible user-facing text.
- Scope repeated controls to their labeled field group or open component.
- Use OrangeHRM component classes only when no reliable accessible relationship is available.
- Avoid brittle position-based selectors and unscoped page-wide option queries.
- Keep assertions focused on visible user behavior.

Examples:

```ts
page.getByRole('button', { name: 'Search' });
fieldGroup(page, 'Employment Status').locator('.oxd-select-text');
page.locator('.oxd-select-dropdown').getByRole('option', {
  name: status,
  exact: true,
});
```

Detailed locator rationale is available in [Locator Notes](docs/locator-notes.md).

---

## Historical Shared Public Demo Strategy

OrangeHRM is a public environment whose records, lookup values, sessions, and availability can change while the suite is running.

The original suite accounted for these constraints through the following practices.

- keeping every scenario read-only;
- running with one worker to reduce pressure on the shared service;
- deriving suitable search values from the current application state;
- synchronizing dynamic searches with application responses before asserting the rendered UI;
- avoiding fixed record counts, employee names, leave balances, and other volatile expected values;
- using explicit data-dependent skips when the environment cannot satisfy a documented precondition;
- keeping each test independently authenticated and self-contained.

The historical run recorded two data-dependent skip reasons.

- the Leave status scenario skips when the current default result set contains no row from which to derive a matching status;
- the PIM pagination scenario skips when the Employee List currently contains fewer than two result pages.

No product defect was confirmed during this project. Observed instability was treated as an environment risk unless reproducible product evidence showed otherwise.

---

## Historical Run

The repository reported these cross-browser results for commit `1322ef0edf08de9d8f5e1f27a9638bd462980e3f`. The exact run date is unconfirmed.

```text
Chromium: 21 passed, 2 skipped
Firefox: 21 passed, 2 skipped
WebKit: 21 passed, 2 skipped

63 passed
6 data-dependent skips
0 failed
0 flaky
```

Execution scope:

- 23 automated scenarios
- Chromium, Firefox, and WebKit
- 69 total cross-browser executions
- GitHub Actions manual cross-browser run

---

## Prospective Offline Checks

Discovery, type checking, and runtime refusal verification are NOT_RUN for this revision. The commands below are defined for a separately approved controlled environment with pinned dependencies.

```bash
npm run discover
npm run typecheck
```

Discovery is configured to list the 69 configured instances across three browser projects. Type checking is configured to check the source without emitting compiled files. The planned checks use no demo credentials, environment file, or browser installation.

`npm test` and the existing per-browser, UI, debug, and report scripts are configured to exit with `[R03:LIVE_EXECUTION_DISABLED]`. The checked-in Playwright config is designed to admit only the fixed discovery invocation. The retained specs use a fixture designed to refuse before acquiring a browser page. These controls were reviewed at source level, and their runtime behavior remains unverified.

Native Playwright report, trace, UI, and server commands, alternate configs, and executable reporter or output overrides are unverified and outside the approved execution scope. Diagnostic changes were reviewed at source level. Confidentiality across execution routes and historical artifacts remains unverified.

---

## GitHub Actions

Static review found an inert manual workflow with empty token permissions and a disabled job. No fresh CI execution was performed for this revision. The repository-wide Actions setting was observed disabled on 7 December 2026.

---

## QA Documentation

These pages preserve historical project evidence. Commands documented there are outside the current execution scope.

### [Test Plan](docs/test-plan.md)

Project scope, strategy, risks, environment constraints, automation approach, and traceability.

### [QA Summary Report](docs/qa-summary-report.md)

Final execution results, coverage status, skip rationale, quality assessment, and project conclusion.

### [Exploration Log](docs/exploration-log.md)

Exploratory sessions, confirmed observations, investigated behavior, and execution evidence.

### [Manual Test Cases](docs/test-cases.md)

Twenty-four prioritized cases with preconditions, steps, expected results, and automation status.

### [Locator Notes](docs/locator-notes.md)

Locator decisions, component behavior, synchronization findings, and stable Playwright examples.

---

## Quality Practices Demonstrated

- Risk-based test prioritization
- Read-only testing in a mutable shared environment
- Functional regression coverage across four product areas
- Historical cross-browser execution in Chromium, Firefox, and WebKit
- Reusable test helpers without over-engineering
- Stable, scoped locator selection
- Dynamic current-state test-data handling
- Response-based synchronization with UI-focused assertions
- Explicit and evidence-backed skip conditions
- Manual and automated test traceability
- TypeScript type-check configuration

---

## What I Learned

- How to design end-to-end UI automation for a shared and changing public environment
- How to select stable Playwright locators for custom OrangeHRM controls
- How to organize tests by product feature and reuse only genuinely repeated workflows
- How to derive expected values from the current application state instead of hard-coding volatile data
- How to synchronize UI validation with dynamic application responses
- How to distinguish product behavior from environment instability
- How to use explicit skips for missing test preconditions without concealing failures
- How to configure the same suite for Chromium, Firefox, and WebKit
- How to connect exploratory findings, risks, manual cases, automated tests, and final reporting

---

## Project Status

The project is intended for source inspection, test-design review, and documentation review. The version tag `v1.0.2` and linked QA documentation retain historical project evidence.

---

## Author

Kateryna Yeromenko

GitHub: [Yeromenko-Kateryna](https://github.com/Yeromenko-Kateryna)
