# NOA v2 — Foundation

A clean rebuild of NOA. This branch is intentionally isolated from the existing application.

## Branch
- `noa-rebuild`

## Principles
- Mobile-first responsive shell
- Shared design tokens and base styles
- Feature modules remain independent
- No framework or build step in the foundation
- No application data is created or migrated in this step

## Structure
```
index.html
assets/
  noa-v2/
    tokens.css
    base.css
    shell.css
    app.js
```

## Current scope
STEP 01 establishes only the visual and technical shell: navigation placeholders, responsive layout, typography, spacing, and entry point. Actual scheduling, class, attendance, board, and other tools will be designed and implemented in separate steps.

## Preview
This branch is not yet the published GitHub Pages branch. The production site remains unchanged until a deliberate deployment step.
