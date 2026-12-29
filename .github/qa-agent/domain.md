# Domain knowledge

<!--
Written by your team, read by the qa-agent agents — mostly the triage step, which decides which failures share
a root cause and whether a failure looks like a bug, an environment problem or a test problem.
Keep it short and factual; add to it whenever the team learns something new about the system.
Replace every comment like this one with your content. See examples/online-shop/ in the qa-agent package.
-->

## Glossary

<!-- Business terms as they appear in tickets → what the UI calls them → backend names/codes.
| Term (tickets) | UI label | Backend / API |
|---|---|---|
-->

## States and status flows

<!-- The states your main objects go through, in order, and which service moves them on.
Example: Created → Confirmed → Shipped → Delivered (shipping service), Cancelled from Created/Confirmed.
-->

## Grouping rules for triage

<!-- When are two failures the same issue, and when not? Examples:
- Different expected states ("Confirmed" vs "Delivered") are separate issues — different services.
- Same expected and same actual state → likely one root cause.
- A 5xx from <service> in many tests at once → one environment issue.
-->

## Known behaviour

<!-- Things that look like bugs but are not (scheduled jobs, delays, nightly maintenance windows …). -->
