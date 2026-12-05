---
"@first-commit/components": minor
"@first-commit/design-tokens": minor
---

App frame components: `AppShell` (header, a sidebar and a main area that scroll on their own, a footer that stays in view; `app-shell.sidebar-width` token) and `Nav` (a named navigation of links with an icon and a label, as a vertical list or a tab bar, `current` page). Their parts need no context, so they compose in Astro pages too. A `resizable` sidebar narrows to icons below its minimum width (`Label`, `Expanded`). An `interactive` table row shows a pointer cursor, for rows that handle their click.
