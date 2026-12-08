# Launch kit — Avkash v2 open core

| File                                                                     | What it is                                                                 |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| [positioning.md](positioning.md)                                         | The one positioning: line, villain, hero, three rules, voice, honesty list |
| [claims.md](claims.md)                                                   | Every public claim → code evidence + test; the cut list; launch blockers   |
| [scoreboard.md](scoreboard.md)                                           | 30-day targets and kill thresholds, written before launch                  |
| [channels/show-hn.md](channels/show-hn.md)                               | Show HN title options, body, prepared answers                              |
| [channels/reddit-selfhosted.md](channels/reddit-selfhosted.md)           | r/selfhosted post (stack + honest "no UI" up front)                        |
| [channels/reddit-developersindia.md](channels/reddit-developersindia.md) | r/developersIndia post (lived pain, collect real rules)                    |
| [channels/linkedin-hr-leaders.md](channels/linkedin-hr-leaders.md)       | Two founder posts for HR leaders + DM template                             |
| [channels/cloud-one-pager.md](channels/cloud-one-pager.md)               | Design-partner one-pager for after a first call                            |

Enforced by `pnpm lint:copy` (in CI): zero banned puffery words in README + this folder, and every
evidence path in claims.md must exist.

## The hardest claim we cut, and why

The obvious India headline was **"leave years that follow the Indian financial year, April–March."**
Every Indian HR buyer would nod at it, and it sits right next to features that are real (CL/SL/EL,
comp-off, carry-forward, encashment). But the leave ledger hardcodes the year as 1 January–31 December
and the rollover job runs on 1 January. Shipping that line would have put a false promise in front of
exactly the buyer we most need to trust us, on the one topic they know better than we do. It's now
stated as a gap in the README, and it's the strongest candidate for the next product change: one fix
that turns a gap into a headline.

Runners-up cut on the same audit: Slack (claimed in the old README, not implemented), API keys and a
documents module (claimed in the architecture doc, not implemented), "2nd/4th Saturday" (we do N-week
cycles, not Nth-Saturday-of-month), and leave policies by level/location (the code exists, but nothing
calls it).

## Before posting anything

The launch blockers in claims.md are resolved and the self-host path was verified from a cold start.
What's left is human work: confirm the public repo URL in the channel drafts, fill in name/contact
placeholders, and pick the Show HN title.
