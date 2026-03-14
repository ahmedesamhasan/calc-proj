# Age Calculator App

A polished age calculator built with plain HTML, CSS, and JavaScript.

## What changed in this version

- Added keyboard shortcuts for common actions
- Added reusable history items with per-item delete controls
- Added copy-summary action for the current result
- Added subtle motion with reduced-motion support
- Added GitHub-ready cleanup with MIT license, `.nvmrc`, and CI workflow
- Kept the project static-hosting friendly for GitHub Pages and Netlify
- Preserved modular JavaScript with small focused files

## Keyboard shortcuts

- `Enter` calculates the age from the form
- `Esc` resets the form while typing in an input
- `Alt + T` toggles the theme
- `Alt + L` toggles the language

## Project structure

```text
Age-Calculator-App/
├── .github/workflows/static-checks.yml
├── assets/
│   ├── css/
│   │   └── main.css
│   ├── images/
│   │   ├── favicon.svg
│   │   └── og-cover.svg
│   └── js/
│       ├── i18n.js
│       ├── main.js
│       ├── ui/
│       │   ├── form-handler.js
│       │   ├── history-manager.js
│       │   ├── keyboard-shortcuts.js
│       │   └── theme-toggle.js
│       └── utils/
│           └── date-utils.js
├── tests/
│   └── date-utils.test.js
├── 404.html
├── index.html
├── LICENSE
├── netlify.toml
├── package.json
└── README.md
```

## Run locally

Open `index.html` directly in the browser, or serve it with any small static server.

Example with Node.js:

```bash
npx serve .
```

## Run tests

```bash
npm test
```

## Deploy notes

- Relative asset paths are already used, so the app works locally and on subpaths
- `404.html` is included for static-hosting fallback use cases
- `netlify.toml` includes a few basic security headers
- Update `og:image` to a public absolute URL after deployment for better social preview results

## Why this version is stronger for review

- Better keyboard accessibility
- Better reuse flow through saved history
- Cleaner repository handoff for GitHub
- Small focused modules instead of one large script
- Simple testable date logic separated from UI logic


## Latest improvements

- Shareable URL state using `?dob=YYYY-MM-DD`
- Auto-load from shared links
- Toast notifications for copy and share feedback
- Small analytics layer through `window.ageCalculatorAnalytics`
- Cleaner result actions for summary copy and link sharing

## Analytics-ready events

The app now pushes lightweight events into `window.ageCalculatorAnalytics`.
That makes it easy to connect a real analytics tool later without changing the UI code.

Current events include:

- `age_calculated`
- `age_calculation_failed`
- `age_form_reset`
- `age_summary_copied`
- `age_share_link_copied`
- `age_history_reused`
# calc-proj
