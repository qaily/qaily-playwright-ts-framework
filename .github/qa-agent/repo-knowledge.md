# Repo knowledge for test creation

<!--
What makes a new test right on the first attempt is knowledge of this repo. The test creator reads this file
before it writes anything. One section each; keep them current — every creation report ends with "## Learned",
add those lines here in the same branch as the test.
-->

## Glossary

<!-- Business term (as in tickets) → form option → list label → backend codes. -->

## Scenario patterns

<!-- How each family of features is verified, with a template scenario each, and which envs each pattern runs on. -->

## Tags and schedule

<!-- What every tag does (@skip-<env>, @lock:<user>, suite tags …), the scheduled workflows with their cron (UTC),
tag filter and env matrix, and which tags PR/push runs pick up. -->

## Form and page maps

<!-- Per form/page: field → locator → page-object method → data-table key; which fields become mandatory when. -->

## Test data

<!-- Test users per env and what they may be used for; where credentials live; the cleanup fixture and what it covers. -->

## Environment notes

<!-- What can't be reached from a developer machine (`npx qa-agent doctor` shows it), proxy notes, known transient failures. -->

## Conventions

<!-- Branch name, commit message format and hooks, where features/steps/page objects/test data go, files never to commit. -->
