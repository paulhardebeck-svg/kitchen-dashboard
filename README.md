# Kitchen Dashboard

A family dashboard for a wall monitor in the kitchen: calendar, chores and groceries on one screen, readable from across the room.

**Live:** https://paulhardebeck-svg.github.io/kitchen-dashboard/

![Kitchen Dashboard in a desktop browser: date, weather and clock across the top, then the Calendar panel with Agenda and Week buttons, the Chores panel, and Tonight's dinner above the Groceries panel](docs/screenshot.png)

## The problem

Our family's calendar, chores and grocery needs lived in three places, and nobody checked them. This puts all three on one screen in the kitchen, where everyone already is.

It's built for three people (Paul, Kate and Peyton) and one wall monitor. It's done when it runs on GitHub Pages, reads from 10 feet away, and Kate can check off a chore without help.

## What it does

- **Header:** the weekday above a large date, the family's avatars, the current temperature (°F) with today's condition, high and low, and a large clock.
- **Calendar:** a Google Calendar embed, enlarged so its text reads from a distance. Shows a demo calendar until a real one is configured (see [Privacy](#privacy)).
- **Day / Week / Month toggle:** a segmented control above the calendar. Google's embed has no Day view, so **Day** shows its Agenda (upcoming events, today first). **Week** and **Month** use a little less zoom so every day fits. The last choice is remembered.
- **Chores:** big tap-anywhere rows with a checkbox in the owner's color, "Owner · when", a "1 of 4 done" count, and **Reset week** in the ⋯ menu.
- **Tonight's dinner:** today's meal from a weekly plan, in large type in a strip above Groceries. Tap it to change it; **Enter** saves, **Escape** cancels. A day with nothing set shows "Nothing planned". Changes are saved per weekday, so a new Tuesday meal sticks for every Tuesday. The sample plan ([`meals.sample.json`](src/data/meals.sample.json)) covers Monday to Friday.
- **Groceries:** type and press Enter (or **+**), tap an item to cross it off, **Clear checked** to remove what's bought. Two columns, with an item count.
- **Voice groceries:** tap the mic and say your items with a short pause between each ("milk … eggs … bread"), or with "and" between them. It stops 2 seconds after you finish. It shows what it heard before adding and skips anything already listed. Uses the browser's built-in speech recognition (Chrome, Edge, Safari); hidden where unsupported.
- **Night mode:** from 8pm to 6am the colors dim to a dark, low-glare theme, calendar included.
- **Saved in the browser:** chore checks, the grocery list, dinner changes and the calendar view survive a refresh (`localStorage`).
- **Works on a phone too:** panels stack and the page scrolls.
- **Family colors:** Paul, Kate and Peyton each have a color and initials, set once in [`src/config/people.js`](src/config/people.js) and used for avatars, event rows, chore checkboxes and dots.
- **Sample data (dev only):** `npm run dev`, then open `/kitchen-dashboard/?sample` to see the parts of the design that have no data source yet (drawn calendar, chore stars, reward, meal details, Kroger button, footer chips) filled with made-up data. Production never includes it; see [`src/config/features.js`](src/config/features.js).

## Stack

- **React 19 + Vite 8**, plain JavaScript, plain CSS. No UI libraries.
- **`localStorage`** for data, through one small `useLocalStorage` hook.
- **[Open-Meteo](https://open-meteo.com/)** for weather: free, no API key. The browser fetches the current temperature and conditions on load and **every 15 minutes**, through a `useWeather` hook. If a fetch fails, the last reading stays on screen.
- **Web Speech API** (the browser's built-in speech recognition) for voice groceries, through a `useSpeechRecognition` hook. No libraries or API keys. Works in Chrome, Edge and Safari; the mic is hidden in Firefox.
- **Claude Code** wrote the code, opened every PR and checked layouts with headless-browser screenshots.
- **GitHub Actions + GitHub Pages** build and publish the site on every push to `main`.

## How it was built

**Brief first.** Before any code, I wrote a [one-page brief](BRIEF.md): the problem, the users, what's in v1, what's out, and what "done" means. Every PR was checked against it.

**One PR per feature.** Each feature went on its own branch, got a PR with a summary and test notes, and was merged before the next one started:

| PR | Feature |
|---|---|
| [#1](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/1) | Scaffold: React + Vite, 3-panel layout, live clock, `CLAUDE.md` conventions |
| [#2](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/2) | Chore list with saved checks and weekly reset |
| [#3](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/3) | Grocery list, plus a reusable `useLocalStorage` hook |
| [#4](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/4) | Calendar embed from an env variable, with demo fallback |
| [#5](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/5) | Deploy to GitHub Pages with GitHub Actions |
| [#6](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/6) | Polish: 10-foot type, high contrast, night mode, phone layout |
| [#7](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/7) | Bump GitHub Actions to current versions |
| [#8](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/8) | This README and the `NOTES.md` log |
| [#9](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/9) | Fix the Chores footer on shorter screens |
| [#10](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/10) | Rename `brief` to `BRIEF.md` |
| [#11](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/11) | Voice input for groceries, plus a reusable `useSpeechRecognition` hook |
| [#12](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/12) | Update the README screenshot |
| [#13](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/13) | Voice groceries: split items on pauses |
| [#14](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/14) | Log the real-speech check of pause splitting |
| [#15](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/15) | README: extend this table and add the voice pause-splitting fix |
| [#16](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/16) | README: add speech recognition to the Stack section |
| [#17](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/17) | Current temperature and weather icon in the header, plus a reusable `useWeather` hook |
| [#18](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/18) | Tonight's dinner strip above Groceries, tap to edit |
| [#19](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/19) | README: extend this table through #18 |
| [#20](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/20) | Calendar: Agenda / Week toggle, remembered in `localStorage` |

**Conventions** live in [`CLAUDE.md`](CLAUDE.md), which Claude Code reads every session: plain CSS, one component per file in `src/components`, small commits, no secrets in code.

### Why dinner sits above Groceries

Dinner could go in the header beside the weather, or in a strip above Groceries. Measured on the real layout, the header has only about 290px free between the date and the weather at 1920x1080 (about 210px at 1366x768). That's room for "Homemade pizza", but "Sheet-pan salmon and potatoes" would be cut off or shrunk, which defeats reading it from across the room. The Groceries column has height to spare, and its list already scrolls inside its panel, so a strip there fits without the page scrolling. It also puts tonight's meal next to the list you'd shop for it from.

The cost: on a 1080p screen, Groceries shows about 2½ rows before scrolling instead of 4. Long meal names stop at 2 lines so the strip can't grow further.

## What broke and how it was fixed

The full running log is in [`NOTES.md`](NOTES.md). The highlights:

- **The layout kept overflowing the screen.** First the chores pushed "Reset week" off the bottom, then a long grocery list stretched the page, then one column squeezed another. The fixes: lock the dashboard to the screen height, let lists scroll inside their panels, and use `minmax(0, 1fr)` so grid columns can't grow past their share.
- **The phone layout broke in two ways.** The calendar collapsed to nothing because a phone-only CSS rule came *before* the general rule it was meant to override. And the page was wider than the phone. Moving screen-size rules to the end of the CSS, plus `minmax(0, 1fr)` again, fixed both.
- **The first deploy failed.** The workflow was fine, but GitHub Pages wasn't switched on. One setting (Settings → Pages → Source: **GitHub Actions**) and a re-run fixed it.
- **Night mode had bright white checkboxes.** Browsers draw their own checkboxes; `color-scheme: dark` tells them to draw dark ones.
- **Deploy warnings about Node 20.** Three GitHub Actions were on an outdated runtime. Bumping them to current versions cleared it.
- **The calendar couldn't be tested in the cloud.** Claude Code's sandbox can't reach Google, so it tested the calendar's zoom and night colors with a stand-in page and asked for a check in a real browser.
- **The Chores footer spilled out of its panel** in browser windows shorter than about 1000px. The grocery list could scroll inside its panel but the chore list couldn't. [#9](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/9) lets it scroll too.
- **Voice input turned "milk eggs bread" into one item.** The first real test in Chrome added a single grocery item, because speech recognition returns words without commas and there was no "and" to split on. [#13](https://github.com/paulhardebeck-svg/kitchen-dashboard/pull/13) keeps the mic listening across pauses and makes each pause its own item, stopping 2 seconds after the last word. Along the way: Android Chrome repeats the whole phrase in each chunk, so only new words are kept (whole words only, after "cheesecake" briefly became "Cheese" + "cake"). And Chrome can report "no speech" after a long pause, so words heard earlier are no longer thrown away. Confirmed with real speech: "milk … eggs … bread" adds three items.

## Privacy

**The real calendar address never gets committed.** The app reads it from `VITE_CALENDAR_EMBED_URL`:

- On a computer, it goes in `.env.local`, which is in `.gitignore`. [`.env.example`](.env.example) shows the variable with no value.
- For the live site, it can go in a GitHub repository variable (Settings → Secrets and variables → Actions → Variables), which the deploy workflow reads at build time.

**Demo mode.** If the variable isn't set, the panel shows Google's public US holidays calendar with a "Demo calendar" label. The site never shows an empty panel, and nobody has to share a real calendar to try it.

**One catch:** Vite compiles `VITE_` values into the published JavaScript, so anyone who opens the live site can find the calendar address. Keeping it out of git is not the same as keeping it secret. That's why the real family calendar waits for v2's Google sign-in.

**Weather location.** The weather uses `VITE_WEATHER_LAT` and `VITE_WEATHER_LON` (Denver if unset), set the same way as the calendar address. Like any `VITE_` value they're readable in the live site, so use a rounded location: two decimal places is about 1 km. The browser sends those coordinates to Open-Meteo each time it checks the weather.

Chores, groceries and dinner plans never leave the browser. There's no server and no account.

## Coming in v2

- **Google sign-in**, so the real family calendar can show without making it public or putting its address in the site.
- **Google Sheets sync**, so chores and groceries are shared across the wall monitor and everyone's phones instead of living in one browser.
- **Kroger cart**, to send the grocery list straight to an online order.

## Run it locally

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:5173/kitchen-dashboard/. To use a real calendar or your own weather location, copy `.env.example` to `.env.local`, fill in the values, and restart `npm run dev`.

Other commands: `npm run build` (production build to `dist/`), `npm run lint`.
