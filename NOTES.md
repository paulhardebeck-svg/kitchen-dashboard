# Notes

One line each time something breaks or Claude Code does something unexpected. Newest at the bottom.

- Asked Claude Code to read `BRIEF.md`; the file is actually `brief` (no extension). It read that instead and said so. Renamed to `BRIEF.md` later to match.
- Vite's scaffolder won't write into a non-empty folder, so Claude Code generated the app in a scratch folder and copied it in.
- The Vite template now ships with oxlint, not ESLint. `npm run lint` runs oxlint.
- First push failed with HTTP 403: the Claude GitHub app had no access to the repo. Reconnecting GitHub in claude.ai fixed it.
- Claude Code checked every layout with headless-browser screenshots before opening a PR, and caught most of the bugs below that way.
- Chores v1 overflowed a 1080p screen and pushed "Reset week" off the bottom. Fixed by widening the side panels and tightening the rows.
- A long grocery list stretched the whole page. Fixed by fixing the dashboard to the screen height (`100vh` + `min-height: 0`) so the list scrolls inside its panel.
- The Groceries column then grew and squeezed the Calendar. CSS grid's `1fr` won't shrink below its content; `minmax(0, 1fr)` fixed it.
- Google Calendar is blocked in Claude Code's cloud sandbox, so the embed rendered blank there. Claude Code tested with a local stand-in page instead and flagged it for a real-browser check.
- `VITE_` variables are compiled into the published JavaScript. `.env.local` keeps the calendar URL out of git, but not out of the live site.
- First GitHub Pages deploy failed: "Get Pages site failed". Pages wasn't enabled. Fix: Settings → Pages → Source: GitHub Actions, then re-run.
- Deploy logs warned that three actions ran on deprecated Node 20. Bumped all actions to current majors in PR #7; warnings gone.
- Phone layout: the calendar collapsed to zero height. The phone rule sat above the base rule in the CSS, so the base rule won. Moved all screen-size rules to the end.
- Phone layout: the page was 459px wide on a 390px phone. Same `1fr` problem; `minmax(0, 1fr)` again.
- Night mode: the native checkboxes stayed bright white on the dark theme. `color-scheme: dark` makes the browser draw dark ones.
- Calendar text was still small next to the rest of the page at 1.5× zoom; raised to 1.8×.
- Claude Code used a sub-agent to read the GitHub releases pages before bumping action versions, since it couldn't query other repos directly.
- The live demo calendar shows times in UTC. The embed URL has no `ctz` (time zone) parameter.
- In a 1892×952 browser window (1080p minus toolbars) the Chores footer ("0 of 4 done", "Reset week") hung 53px below the panel; the chore list couldn't scroll like the grocery list. Fixed in PR #9 by letting it scroll inside the panel.
