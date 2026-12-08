# Launch scoreboard — written before launch

Targets are set **before** any post goes out, so we can't move the goalposts afterwards. Each one has the
channel it's attributed to, a target, and a kill/pivot threshold. At day 30 we fill in the "Actual"
column and act on the threshold, not on how the launch felt.

**Window:** 30 days from the first post (Show HN = day 0).
**Owner:** founder. **Review:** day 7 (early read), day 30 (decision).

## Primary metrics (the ones that decide)

| #   | Metric                                                                                    | Attributed to                   | 30-day target | Kill / pivot threshold                                                            | Actual |
| --- | ----------------------------------------------------------------------------------------- | ------------------------------- | ------------- | --------------------------------------------------------------------------------- | ------ |
| P1  | Cloud design-partner calls booked (Indian org, 50–2,000 employees, ≥1 plant/shift site)   | LinkedIn + one-pager + DMs      | 10            | < 3 → the HR-leader message is wrong; re-interview 5 HR heads before more posting | —      |
| P2  | Commercial-license / self-host inquiries (inbound email or issue tagged `licensing`)      | Show HN + r/selfhosted + README | 5             | 0 → AGPL + API-only is a wall for this audience; test a "Cloud first" message     | —      |
| P3  | Developers who self-host and report a real rule (issue or discussion naming their policy) | Show HN + r/developersIndia     | 15            | < 3 → the developer audience isn't the buyer's proxy; stop dev channels           | —      |

## Secondary metrics (useful, never the goal)

| #   | Metric                                   | Attributed to | 30-day target | Why it's secondary                                           | Actual |
| --- | ---------------------------------------- | ------------- | ------------- | ------------------------------------------------------------ | ------ |
| S1  | GitHub stars                             | all           | 500           | Stars measure curiosity, not adoption. Never quote as proof. | —      |
| S2  | Show HN reaching the front page          | Show HN       | yes           | One-day spike; only matters if P2/P3 move after it           | —      |
| S3  | Unique cloners (GitHub traffic → clones) | all           | 300           | Proxy for "tried it"; we have no telemetry and won't add any | —      |
| S4  | Issues filed by non-contributors         | all           | 20            | Signal that people ran it, but includes noise                | —      |

## Rules

- **No telemetry.** Self-host numbers come from GitHub traffic, issues, and people telling us. We do not
  add phone-home code to make this table easier to fill in.
- **Don't count what you can't trace.** A call counts toward P1 only if we can name the channel it came
  from (ask "where did you hear about us?" on every call).
- **Stars are never marketing copy.** Not in the README, not in a post, not on the one-pager.
- **Day-7 early read:** if Show HN got < 20 points and P3 = 0, skip Product Hunt entirely and move the
  effort to direct outreach to HR leaders (see channels/linkedin-hr-leaders.md).

## Channels deliberately not used at launch

| Channel      | Why not (yet)                                                                                                                      |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Product Hunt | The open core has no UI, so there are no screenshots or GIF, which is what that audience votes on. Revisit when Cloud UI is shown. |
| Paid ads     | No proof of fit yet; ads would just amplify an untested message.                                                                   |
| Cold email   | Burns domain reputation before we know which message works. Warm DMs off LinkedIn first.                                           |
