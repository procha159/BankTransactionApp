---
paths:
  - 'src/**/*.{ts,html,css}'
---

# Angular conventions

Condensed from the Angular CLI's `ai-config` guidance for v22.

- Standalone components are the default; don't write `standalone: true` or add NgModules.
- `OnPush` is the default; don't set it explicitly.
- Use signals for state, `computed()` for derived state, and `set`/`update` to change it.
- Use `input()`, `output()` and `model()`, not decorators.
- Use `inject()`, not constructor injection. Prefer `@Service` for new singleton services.
- Use `@if`, `@for` and `@switch`, not the `*ng` directives.
- Use `class` and `style` bindings, not `ngClass` or `ngStyle`.
- Prefer Signal Forms (`@angular/forms/signals`) for new forms.
- Lazy load feature routes.
- Avoid `any`; use `unknown` when a type is uncertain.
- Meet WCAG AA: keyboard access, focus management, labels and contrast.
