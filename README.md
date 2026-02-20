# D&D 5e Character Creator (minimal starter)

This repository contains a minimal Vite + Vue 3 + TypeScript starter for a
slick D&D 5e character creator. It fetches reference data from
https://www.dnd5eapi.co/api/2014.

Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173

Notes
- The app scaffolds pages: Landing, Create (featured builder), Rules, Combat,
  and About. Core API helpers live in `src/api/api.ts` and the character form is
  at `src/components/CharacterForm.vue`.
