# Bug conventions

<!--
How your team writes bugs. The bug flow renders the facts (error, failed step, affected tests, analysis) from
the analysis; these notes guide the parts the agent writes: the summary, the one-sentence description, the
expected result and the test steps. The user and login URL it quotes come from `bugContext` in
qa-agent.config.jsonc and the logs written by `fixtures/logs.ts`.
-->

## Summary

- `<Area>: <what goes wrong>`, for example `Filters: "Done" also shows unfinished tasks`.
- Areas: Sign in, Tasks, Filters, Activity.
- Plain user language, ≤ 90 characters. No environment (it is under Analysis), no locators or test titles.
- One fault per summary. Don't join two with `;` or `and`.

## One fault per ticket

An analysis issue can group failures that have different causes (different expected and received values, different
screens). Before drafting, compare the errors (`npx qa-agent data failure --issue N`). If there is more than one fault,
say so and offer one bug per fault. Only combine them if the user asks to.

## Description and expected result

- Description: one sentence saying what the user sees and where. Quote the wrong value next to the right one if short.
  - Good: `After signing out on stg, the user stays signed in because the sign-out request returns HTTP 500.`
  - Bad: `expect(locator).toBeVisible() failed on TASKBOARD STG.`
- Expected result: one short bullet (`* `) per behaviour, written as what the user should see, not as an assertion.

## Test steps

- Bullet points (`* `), not numbers. This replaces the default numbered steps.
- First bullet: `* Open the app using the login link`.
- Second bullet: `* Log in as <user>`, taken from the `User:` line under Pre-Conditions, for example
  `* Log in as Alex (workspace code 2468)`. Never write "Use the login provided". If there is no `User:` line, take the
  user from the test or its fixture.
- Then one user action per bullet, with the real task names and button labels. Put required data in the step
  (`* With an empty task list, add the task "Write release notes"`).
- Last bullet: what to look at, starting with `Check`.

## Actual result, network error and footer

The CLI renders these; don't edit them. Readability comes from the tests: every `expect` has a message saying what
should have happened, locators are named with `.describe()`, and actions and checks are wrapped in steps. Failed
`/api/` calls are quoted under *Network Error*. The footer is `bugContext.footer` in `qa-agent.config.jsonc`.
If an error is still hard to read, mention it when you ask to create, so the test can be improved.
