# BrokerDesk – Frontend (React + Tailwind)

A runnable React 18 + Tailwind CSS front end for the BrokerDesk insurance brokerage management system.
It covers every screen and interaction in the design mockups. All data is sample data for Kigali, Rwanda, and amounts are in RWF. The demo date is 24 Sep 2026.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

You need Node 18 or newer. The app uses hash routing (`/#/clients`), so `dist/` can be hosted on any static server with no extra server setup.

## Screens and routes

| Route | Screen |
|---|---|
| `#/` | My Day (tasks: create/edit/delete, tabs) |
| `#/waiting` | Waiting For |
| `#/clients` | Clients list, create/edit client |
| `#/clients/360` | Client 360 (11 working tabs) |
| `#/onboarding` | Onboarding and KYC |
| `#/needs-assessment` | Needs assessment |
| `#/pipeline` | Sales pipeline |
| `#/tenders` | Tenders: register, list and per-tender detail |
| `#/quotes` | Quotes and insurer comparison |
| `#/policies` | Policy management |
| `#/renewals` | Renewals |
| `#/claims` | Claims: list, detail, register |
| `#/complaints` | Complaints |
| `#/commission` | Commission and reconciliation |
| `#/offboarding` | Offboarding |
| `#/dashboards` | Executive, manager and executive-officer dashboards |
| `#/admin` | Admin and configuration |
| `#/login` | Login, MFA and security |

## Project structure

```
src/
  App.jsx             routes (HashRouter, lazy-loaded screens)
  main.jsx            entry point
  index.css           Tailwind directives and base styles
  lib/dc.jsx          DCLogic base class, css() helper, <A> link, per-screen state cache
  i18n/               language switcher, translator and French dictionary
  components/         Sidebar, Topbar, Toast
  screens/            one file per screen
```

### How a screen works

Each screen is a class that extends `DCLogic`, which is a `React.Component`:

- `state` holds the screen's data: sample records, filters, open drawers and forms.
- `renderVals()` turns state into display values and event handlers. This is where the business logic lives.
- `view(V)` is the JSX markup, styled with Tailwind classes.

Each screen's state is cached in memory, so it survives moving between screens (for example, a task you add on My Day is still there when you come back).
Transient UI is not cached. That covers modals, toasts and open forms.
A full page reload resets everything to the sample data.

### Languages (English / French)

Users switch language with the EN / FR toggle in the top bar (and on the sign-in screen). The choice is saved in the browser.

- `src/i18n/index.jsx` holds the language context, the switcher and the translator.
- `src/i18n/fr.js` and `src/i18n/fr/*.js` hold the French dictionary. Keys are the English text itself, so screens keep their English markup and logic.
- Every screen's rendered output is translated in `DCLogic.render()`. Only visible text (JSX text, `placeholder`, `aria-label`, `title`, `alt`) changes. Data values, `<option>` values and input values stay in English, so filters and comparisons keep working.
- Text built from values uses `{0}` placeholders, e.g. `'{0} days · target {1}': '{0} jours · objectif {1}'`.
- Dates such as `24 Sep 2026` are localized automatically. Names, places and references are left as they are.
- Text that ends up in an editable field (an email draft, for example) must be translated when it is created, with `this.t('...')` in the screen.

When you add or change screen text, add the French entry too. To list what is missing:

```bash
node scripts/extract-strings.mjs --missing
```

In dev, with French selected, `window.__i18nMissing()` in the browser console lists the text shown so far that has no translation.

To add another language, add a dictionary next to `fr.js`, register it in `DICTS` and `LANGS` in `src/i18n/index.jsx`.

### Connecting a real backend

The sample records are the initial `state` in each screen's constructor or logic. To connect an API:

1. Load the data in `componentDidMount`, then call `setState`.
2. Replace the in-memory updates in the handlers (`save…`, `delete…`, `register…`) with API calls.

The PostgreSQL schema delivered earlier matches the entities used here.
