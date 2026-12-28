---
name: ui-widget
description: Build interactive, accessible React UI widgets with keyboard support, loading/empty states, and clean state management.
---

# UI Widget Blueprint

When asked to build an Interactive UI widget or feature component, follow these exact steps:

1. **Component Structure:** Create component in `src/components/<WidgetName>/<WidgetName>.tsx` along with `<WidgetName>.module.css`.
2. **Accessibility:** Include proper `aria-label` attributes, semantic HTML (`<button>`, `<section>`, `<label>`), and keyboard support (`Enter` / `Escape` where appropriate).
3. **Edge States:** Explicitly handle empty state, validation error state, and clear/reset actions.
4. **Verification:** Wire the widget into `App.tsx` and run `npx tsc -noEmit` before finishing.