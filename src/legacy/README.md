## Legacy Theme Source Layout

This project keeps migrated WordPress source in a Next.js-native structure:

- `src/legacy/theme` -> PHP template source files used only as input for HTML extraction.
- `public/assets` -> static files served by Next.js (`images`, `js`, `docs`, `style.css`, etc.).

The runtime app must not depend on WordPress.
All URLs are normalized to local Next.js paths (for example, `/assets/...` and `/api/ajax`).
