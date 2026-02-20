
# [PROJECT_NAME] Constitution
<!-- Character Creator (D&D) minimal constitution populated to match project -->

## Core Principles

### I. Static-First
Every feature should be usable with static hosting only; runtime must not
require server-side rendering or custom backends.

### II. Frameworked UX (Vue + TypeScript)
Use Vue 3 (Composition API) with TypeScript for predictable reactivity and
maintainable components. The app must still produce static assets suitable for
simple hosts.

### III. API-Driven (Authoritative Data)
The D&D 5e API is the authoritative source for rules and reference data; UI
lists and lookups must be driven by API endpoints and cached client-side when
appropriate.

### IV. Accessible & Minimal UI
Form controls must be accessible, keyboard-navigable, and optimized for fast
character creation flows with clear loading and error states.

### V. Testable & Simple
Prefer small, testable components and straightforward logic. Avoid needless
complexity; document decisions and trade-offs.

## Technology & Data (Constraints)

- Tech stack: `Vue 3` (Composition API) + `TypeScript`.
- Build: minimal `Vite` setup recommended, but app must run as static files.
- Core API base: `https://www.dnd5eapi.co/api/2014`.

API endpoints (index and reference)

- `GET /races` — populate `Race` select.
- `GET /classes` — populate `Class` select.
- `GET /subclasses` — populate `Subclass` select (contextual to class).
- `GET /alignments` — populate `Alignment` select (single choice); detail `/alignments/:index`.
- `GET /languages` — populate `Languages` multiselect; detail `/languages/:index`.
- `GET /subclasses` — populate `Subclass` select (contextual to class).
- `GET /rule-section` — index of rule sections for reference browsing.
- `GET /conditions/` — list of conditions (game mechanics reference).
- `GET /damage-types/` — list of damage types (game mechanics reference).
- `GET /magic-schools` — list of magic schools (game mechanics reference).

Data mapping (UI → API)

- `Name` (text): local only; optional `localStorage` persistence.
- `Race` (select): consumes `/races`; store `name` and `index`/`url` for details.
- `Class` (select): consumes `/classes`.
- `Subclass` (select): consumes `/subclasses`; filter by selected `class` when
	applicable; store `name`, `index`, `url`.
- `Alignment` (select): consumes `/alignments` (store `name` and `index`/`url`).
- `Languages` (multiselect): consumes `/languages` (store `name` and `index`/`url`).
- `Rule Sections`: `/rule-section` index; fetch detail entries lazily to show
	descriptions.
- `Conditions`, `Damage Types`, `Magic Schools`: reference lists for the
	in-app reference panel; store `name` and `index`/`url` for lazy fetch.

Behavior & UX (requirements)

-- On load: fetch core lists (`races`, `classes`) in parallel; also fetch
	reference lists (`alignments`, `languages`, `conditions`, `damage-types`,
	`magic-schools`, `rule-section`) in background; show a loading indicator.
	Also fetch reference index lists (`conditions`, `damage-types`,
	`magic-schools`, `rule-section`) in background; show a loading indicator.
- Controls dependent on other data (e.g., `Subclass`) remain disabled until the
	required data/context is available.
- `Subclass` loading: recommended lazily on `Class` selection; prefetch option
	configurable.
- Selections show a compact summary (name + short description). Fetch detail
	endpoints lazily when the user expands an entry or on first selection.
- Provide a reference panel for `Rule Sections` and game mechanics lists with
	search and filters to assist character-building decisions.
- Show concise error banners for failed fetches with a `Retry` action.

Security & Performance

- Do not embed API keys (none required for the public D&D 5e API).
- Cache API responses in memory; optionally persist indexes to `localStorage`
	for faster reloads.

## Development Workflow

- Use small, focused commits; include a short PR description linking to this
	constitution when changing behavior or adding endpoints.
- Tests: unit-test core mapping and fetch logic where practical. Manual test
	steps are acceptable for the static UI.
- CI: optional; if added, ensure `vite build` and a basic lint step run.

## Governance

Amendments to this constitution require updating this file and a short note in
the project changelog. Major changes (behavioral or API additions) should be
documented in the PR body and approved by the maintainer.

**Version**: 1.1 | **Ratified**: 2026-02-20 | **Last Amended**: 2026-02-20
