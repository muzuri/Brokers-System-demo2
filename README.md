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

### Connecting a real backend

The sample records are the initial `state` in each screen's constructor or logic. To connect an API:

1. Load the data in `componentDidMount`, then call `setState`.
2. Replace the in-memory updates in the handlers (`save…`, `delete…`, `register…`) with API calls.

The PostgreSQL schema delivered earlier matches the entities used here.
