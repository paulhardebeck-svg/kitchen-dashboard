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
- Voice groceries use the browser's Web Speech API. Chrome, Edge and Safari support it; Firefox doesn't, so the mic button is hidden there and typing still works. It needs HTTPS (GitHub Pages is), asks for mic permission the first time, and Chrome sends the audio to Google to transcribe, so it also needs internet.
- Speech recognition rarely adds commas, so saying "milk, eggs and bread" usually arrives as "milk eggs and bread" → "Milk eggs" + "Bread". Saying "and" between every item works ("milk and eggs and bread"). "Mac and cheese" splits into two items.
- Headless Chromium's built-in speech recognizer never reports an end or an error, so the mic sat on "Listening…" forever. Added a safety stop: 15s max per session, 2s after tapping stop.
- A one-off test of voice input silently used Chromium's real recognizer instead of the scripted fake: Chromium now has the standard unprefixed `SpeechRecognition`, and the hook prefers it over `webkitSpeechRecognition`.
- Playwright's fake clock froze the 1s night-mode color fade halfway, so a night screenshot looked broken (light panels on black). Test artifact, not an app bug.
- First real voice test in Chrome: the list got one item, "Milk eggs bread". Chrome returned no commas and there was no "and" to split on.
- Fix for "Milk eggs bread": voice input now keeps listening across pauses and makes each pause a separate item ("milk … eggs … bread"), stopping after 2s of quiet. Saying it all in one breath with no "and" is still one item.
- Android Chrome is known to repeat the whole phrase so far in each chunk ("milk", "milk eggs", "milk eggs bread"); voice input keeps only the new words. A first version matched part-words, so "cheese" then "cheesecake" became "Cheese" + "cake". It now matches whole words only.
- In keep-listening mode Chrome can report "no-speech" after a long quiet stretch even when words were heard earlier; voice input now keeps those words instead of showing an error.
- Confirmed with real speech in Chrome: "milk … eggs … bread" with pauses between items added three separate items. Pause splitting works outside the test sandbox.
- Weather comes from Open-Meteo (free, no key), refreshed every 15 minutes. Open-Meteo is blocked in Claude Code's sandbox like Google, so tests answered its requests with canned responses, including errors, broken data and no reply.
- Negative temperatures showed as "- 4°" with a gap: the font's fixed-width digits make a hyphen as wide as a number. A real minus sign (−) fixed it, and also stops -0.3 showing as "-0°".
- Weather beside the clock made the header too wide for phones, so the clock wrapped to "10:30 / AM" and the page quietly widened. Smaller phone sizes and nowrap fixed it; on a 320px phone the weather moves above the clock.
- Tonight's dinner: the header had only ~290px free beside the weather at 1080p (~210px at 1366x768), too little for a meal name read from 10 feet, so it went in a strip above Groceries instead.
- The first dinner strip let a long meal name run to 3 lines in big type, which squeezed the grocery list down to about one visible row. Smaller text and a 2-line cap fixed it; Groceries still shows about 2½ rows instead of 4 before scrolling.
