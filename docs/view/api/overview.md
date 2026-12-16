---
title: Component API Overview
description: Compatible component API for @hedystia/view with hooks, components and direct DOM updates.
---

# Component API Overview

`@hedystia/view/api` provides a familiar component API for `@hedystia/view` without adding a Virtual DOM. It uses View's real DOM nodes, signals and cleanup system.

Components that do not use hooks keep the standard View fast path. Components that use hooks rerender only their own DOM boundary when state changes. There is no tree diffing.

## Entry Points

| Entry | Description |
|-------|-------------|
| `@hedystia/view/api` | Hooks, components, element helpers and render helpers |
| `@hedystia/view/api/client` | `createRoot` and `hydrateRoot` |
| `@hedystia/view/api/render` | `render`, `hydrate`, roots, unmount and DOM helpers |
| `@hedystia/view/api/server` | `renderToString`, `renderToStaticMarkup`, `renderToReadableStream` and `renderToPipeableStream` |
| `@hedystia/view/api/jsx-runtime` | JSX runtime entry |
| `@hedystia/view/api/jsx-dev-runtime` | Development JSX runtime entry |

Most names are also exported from `@hedystia/view` when they do not conflict with existing View exports.

## Quick Start

```tsx
import { createRoot, useState } from "@hedystia/view/api";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button type="button" onClick={() => setCount((value) => value + 1)}>
      Count: {count}
    </button>
  );
}

createRoot(document.getElementById("root")!).render(<Counter />);
```

To use `@hedystia/view/api` as the JSX source, set `jsxImportSource` in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "@hedystia/view/api",
    "moduleResolution": "bundler",
    "target": "esnext",
    "module": "esnext",
    "strict": true
  }
}
```

The standard `@hedystia/view` JSX runtime also works with these components.

## Sections

- **[Hooks](/view/api/hooks)**: State, effects, context, external stores, transitions and async values.
- **[Components](/view/api/components)**: Element helpers, context, Suspense, lazy, memo, forwardRef, class components, Children and portals.
- **[Rendering](/view/api/rendering)**: `render`, `hydrate`, `createRoot`, `hydrateRoot`, `unmountComponentAtNode` and helpers.
- **[Server Rendering](/view/api/server)**: String rendering and readable or pipeable HTML streams.

## Behavior Notes

- Hooks keep their state across updates of their own component.
- Effects run after commit and clean up when dependencies change or the component unmounts.
- Context providers rerender consumers that use the context.
- Flow components (`Show`, `For`, `Index`, `Switch`, `Portal`, `Suspense`) keep branches isolated and dispose removed branches.
- No Virtual DOM is created. Updates target the affected component boundary or reactive binding directly.
