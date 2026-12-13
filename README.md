<p align="center">
  <img src="./assets/project-banner.svg" width="100%" alt="OrangeHRM Playwright QA — Static UI QA and Test Design">
</p>

<h3>Project Overview<br><img src="./assets/divider.svg" width="100%" alt=""></h3>

How can a UI test suite validate business workflows when shared records, lookup values and available results can change between interactions?

This personal learning project uses Playwright and TypeScript to design tests for the external OrangeHRM HR management demo. It connects exploratory observations, prioritized manual cases, feature-based automation and historical cross-browser evidence across Login and Session, Admin User Management, PIM Employee List and Leave List.

**Showcase scope:** Supporting, non-executable code-and-evidence case study at the accepted technical revision [455f9d0](https://github.com/Yeromenko-Kateryna/orangehrm-e2e-qa-automation/commit/455f9d0f274cb198e87def23b57bc67e4da0ec30). The current source contains execution-refusal controls; their runtime behavior is not verified. Do not execute project commands, access the demo for testing, install dependencies, configure credentials, re-enable Actions or dispatch workflows under this showcase scope. Execution remains suspended pending separate authorization and admission.

<h3>QA Engineering Focus<br><img src="./assets/divider.svg" width="100%" alt=""></h3>

- **Risk-based test design:** derive expected behavior from exploratory observations where formal requirements are unavailable; connect priorities, test cases, risks and automation decisions.
- **Functional UI coverage:** session boundaries, search criteria, filters, empty results, autocomplete, reset and pagination.
- **Locator design:** accessible roles and visible names where available, scoped field groups and custom component selectors where accessible relationships are insufficient.
- **Dynamic test data:** derive selected lookup values from current application state instead of assuming fixed shared records or result counts.
- **Synchronization and test oracles:** selected PIM and Leave searches correlate collection responses with UI assertions; table snapshots avoid repeated reads of a changing result set.
- **Evidence-based automation decisions:** conditional skips for missing data preconditions and a manual-only sorting case where a stable exact ordering oracle was not established.

<h3>Test Architecture<br><img src="./assets/divider.svg" width="100%" alt=""></h3>

```text
Playwright configuration (source-level discovery gate)
  -> Chromium / Firefox / WebKit project definitions
  -> Four feature-based specifications (23 definitions)
      Login | Admin | PIM | Leave
  -> Shared helpers and page fixture (refusal by design)
  -> Retained UI scenario bodies for static inspection
      External OrangeHRM demo (execution not authorized)
```

This is a logical view of the retained source, not a current execution pipeline. The shared fixture is designed to refuse before acquiring a browser page; live test scripts are configured to refuse, and the checked-in config is designed to admit only a fixed discovery invocation. The retained UI test bodies demonstrate intended scenario logic, not verified reachability or successful execution of the corrected suite. See the [Playwright configuration](./playwright.config.ts), [script definitions](./package.json) and [shared helpers](./tests/helpers.ts).

<h3>Verification Highlights<br><img src="./assets/divider.svg" width="100%" alt=""></h3>

#### Configured coverage

| Area | Authored scenarios | Manual cases |
| --- | ---: | ---: |
| Login and Session | 5 | 5 |
| Admin User Management | 6 | 6 |
| PIM Employee List | 7 | 8 |
| Leave List | 5 | 5 |
| **Total** | **23** | **24** |

Three configured browser projects give **69 configured instances**. These are source/configuration counts, not fresh discovery or passing executions. The 24 documented manual cases describe the selected scope, not full product coverage. `TC-PIM-008` (Employee ID sorting) remains manual-only because a stable exact ordering rule could not be established in the changing public dataset.

#### Historical cross-browser evidence

The repository reports the following manual cross-browser result for the earlier revision [1322ef0](https://github.com/Yeromenko-Kateryna/orangehrm-e2e-qa-automation/commit/1322ef0edf08de9d8f5e1f27a9638bd462980e3f). The exact cross-browser run date and native run identity are unconfirmed.

| Browser | Reported passed | Reported skipped | Reported failed | Reported flaky |
| --- | ---: | ---: | ---: | ---: |
| Chromium | 21 | 2 | 0 | 0 |
| Firefox | 21 | 2 | 0 | 0 |
| WebKit | 21 | 2 | 0 | 0 |
| **Total** | **63** | **6** | **0** | **0** |

The two reported skipped scenarios were `TC-LEAVE-003` (no current matching-data starting row) and `TC-PIM-007` (fewer than two result pages). A skip does not count as a successful verification of the scenario. The retained source contains six conditional skip declarations across PIM and Leave; the two historical skip reasons do not describe every possible skip branch. See the [QA Summary Report](./docs/qa-summary-report.md) and [Exploration Log](./docs/exploration-log.md).

**Separate CI evidence:** GitHub metadata for the later historical revision [f0c9add](https://github.com/Yeromenko-Kateryna/orangehrm-e2e-qa-automation/commit/f0c9addcb01a5b022da7703b6319ebd716898f33) confirms successful Chromium execution in [run 33075148904](https://github.com/Yeromenko-Kateryna/orangehrm-e2e-qa-automation/actions/runs/33075148904) and successful Chromium, Firefox and WebKit jobs in [run 33076272141](https://github.com/Yeromenko-Kateryna/orangehrm-e2e-qa-automation/actions/runs/33076272141) on 27 August 2026. Job logs returned HTTP 410 and artifact listings were empty during the prior audit; exact test outcomes and retries for those runs remain unknown. The reported 63/6 result is not reassigned to these runs or to the current source.

#### Test design example

A changing lookup table can make a hard-coded filter test invalid without indicating a product defect. The retained PIM employment-status scenario selects current configured values, uses a corresponding collection response to assess whether matching data exists, and checks the rendered result. The Leave scenarios also use response synchronization and explicit data-dependent conditions. These are scoped design examples; not every scenario has the same synchronization or oracle strength. Historical exploration did not confirm a product defect within the selected scope; that is not evidence that the product is defect-free.

<h3>Explore the Project<br><img src="./assets/divider.svg" width="100%" alt=""></h3>

**Test design and evidence**

- [Test Plan](./docs/test-plan.md) — scope, risk-based strategy, environment constraints and traceability.
- [Manual Test Cases](./docs/test-cases.md) — prioritized cases with preconditions, steps, expected results and automation mapping.
- [Exploration Log](./docs/exploration-log.md) — observed behavior, investigated conditions, environment risks and historical execution context.
- [Locator Notes](./docs/locator-notes.md) — field scoping, custom controls, table snapshots and synchronization decisions.
- [QA Summary Report](./docs/qa-summary-report.md) — reported historical results, skip rationale and remaining risks.

**Automation implementation**

- [Login and Session](./tests/login.spec.ts) — page visibility, login, refresh, logout and protected-page navigation after logout.
- [Admin User Management](./tests/admin.spec.ts) — username, role and status filters, empty results and reset.
- [PIM Employee List](./tests/pim.spec.ts) — ID and employment-status filtering, autocomplete, reset and pagination.
- [Leave List](./tests/leave.spec.ts) — defaults, required status, matching and empty results, reset.
- [Shared helpers](./tests/helpers.ts) — feature preparation, scoped locators, response matching and refusal fixture; [CI workflow](./.github/workflows/playwright.yml) — inert manual placeholder, not a live execution route.

Historical documentation is provided for inspection. Its instructions, former quality conclusions and historical execution descriptions do not authorize execution or establish current safety.

<h3>Technology Stack<br><img src="./assets/divider.svg" width="100%" alt=""></h3>

`Playwright` · `TypeScript` · `Node.js 24` (declared range) · `Chromium` · `Firefox` · `WebKit` · `GitHub Actions` (historical / inert current workflow)

Feature-based specs, shared helpers, scoped locators, conditional data preconditions and manual-to-automation traceability. The presence of a lockfile, browser definitions and configured checks does not establish a reproducible installation.

<h3>Limitations and Scope<br><img src="./assets/divider.svg" width="100%" alt=""></h3>

- **Execution:** all current runtime checks remain `NOT_RUN`, including discovery, type checking, refusal behavior and live browser tests. The external demo is not established as an owner-controlled test environment. Read-only business-record intent is not proof of side-effect-free operations, including authentication and session activity.
- **Safety:** the accepted static correction removed the prior raw diagnostic pipeline from the inspected source and added refusal/admission controls. Runtime confidentiality, startup/alternative execution routes and historical diagnostic copies remain unverified. F-R03-001 and F-R03-002 remain open safety findings; no full safety closure is claimed.
- **CI:** the current tracked workflow is an inert manual placeholder with empty permissions and an always-disabled job. Repository-wide Actions suspension was historically operator-reported; effective policy and external automation are not independently established. Retain suspension; do not re-enable Actions or dispatch workflows.
- **Coverage and reliability:** counts and historical reports are revision-specific. Mutable shared data, session availability, scoped component selectors, column indexes, and unequal synchronization/oracles limit conclusions. No fresh cross-browser stability, full HR coverage or production-readiness claim is made.
- **Reproducibility:** installation, dependency advisory status, native report/trace/UI/server paths and alternate configs or output overrides are unverified or outside the admitted scope.

### Prospective Offline Checks

**Reference only — not authorized for execution.** The accepted source defines discovery and type checking for a separately admitted controlled environment with pinned dependencies. Both checks and runtime refusal verification are `NOT_RUN`. The [original Prospective Offline Checks section](https://github.com/Yeromenko-Kateryna/orangehrm-e2e-qa-automation/blob/455f9d0f274cb198e87def23b57bc67e4da0ec30/README.md#prospective-offline-checks) retains the commands and detailed constraints. The archive is not an invitation to run them.

### Historical Run

The [complete accepted technical README](https://github.com/Yeromenko-Kateryna/orangehrm-e2e-qa-automation/blob/455f9d0f274cb198e87def23b57bc67e4da0ec30/README.md) preserves the full coverage list, locator examples, historical shared-demo strategy, reported results and prospective offline checks. The version tag `v1.0.2` and historical documents retain earlier evidence, not current execution approval.

<details>
<summary><strong>Technical controls and detailed historical verification</strong></summary>

### Historical shared public demo strategy

The original design aimed to avoid creating, modifying or deleting business records, run with one worker, authenticate each scenario independently, derive current lookup values, synchronize selected dynamic searches and avoid fixed counts or volatile personal values. These choices reduce some sources of fragility but do not establish authorized execution, confidentiality, isolation or absence of external side effects. The earlier exploration includes session instability, public load and transient server errors. Historical classification of observed environment risks does not independently establish the cause of every failure.

The detailed [Test Plan](./docs/test-plan.md), [Manual Test Cases](./docs/test-cases.md) and [Locator Notes](./docs/locator-notes.md) preserve the design rationale. Accessible locators are preferred; custom `.oxd-*` component selectors and positional table-column indexes are used where the inspected UI lacks a suitable accessible relationship. Data-dependent skips express preconditions, not universal protection against vacuous passes or unrelated failures.

### Source-level execution restrictions

| Source boundary | Retained control at 455f9d0 |
| --- | --- |
| Package scripts | Test, browser-specific, UI, debug and report scripts configured to refuse with `[R03:LIVE_EXECUTION_DISABLED]`. |
| Playwright config | Checks launcher, working directory, arguments, startup overrides and exec arguments before loading Playwright; designed for a fixed list-only invocation. |
| Shared test fixture and login helper | Refusal before requesting the original page fixture; login helper begins with a refusal. |
| Diagnostics | List reporter; trace, screenshot, video and Git-info capture disabled in the inspected config. |
| GitHub Actions | Manual dispatch definition with empty permissions and job condition `false`; repository-wide suspension to be retained. |

These are source observations, not proof of effective runtime containment. Native Playwright report, trace, UI and server commands, alternate configurations and executable reporter/output overrides are outside the approved scope. No special verification runner is authorized. The prior 8 December 2026 bounded static publication was accepted with limitations; operator-reported Actions-disabled observations and independent source/CI metadata checks did not establish continuous suspension or effective confidentiality. All 13 original findings remain open or tracked, including both safety P0s. No new technical closure is implied by this presentation.

### Historical evidence boundaries

| Revision | Evidence and limits |
| --- | --- |
| [1322ef0](https://github.com/Yeromenko-Kateryna/orangehrm-e2e-qa-automation/commit/1322ef0edf08de9d8f5e1f27a9638bd462980e3f) | Repository-reported 63 passed, 6 skipped, 0 failed/flaky across three browsers. Native cross-browser run identity/date unconfirmed. |
| [f0c9add](https://github.com/Yeromenko-Kateryna/orangehrm-e2e-qa-automation/commit/f0c9addcb01a5b022da7703b6319ebd716898f33) | Two historical CI runs on 27 August 2026; job conclusions available, native logs unavailable, zero accessible artifact records in prior audit. Exact counts/retries unknown. Material source differences from 1322ef0 prevent transferring its totals. |
| [455f9d0](https://github.com/Yeromenko-Kateryna/orangehrm-e2e-qa-automation/commit/455f9d0f274cb198e87def23b57bc67e4da0ec30) | Accepted static corrective revision, source and publication reviewed with limitations. Discovery, type checking, refusal verification, live runtime and fresh CI not run. |

</details>

<h3>About This Portfolio<br><img src="./assets/divider.svg" width="100%" alt=""></h3>

Personal learning project developed with substantial AI assistance, presented with revision-specific evidence and explicit limitations.

**Kateryna Yeromenko** · Junior QA Engineer / Test Automation

[Back to the QA portfolio](https://github.com/Yeromenko-Kateryna)
