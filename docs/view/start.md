---
title: Getting Started
description: Introduction to @hedystia/view — a reactive UI engine with fine-grained signals and no Virtual DOM.
---

# Getting Started

`@hedystia/view` is a reactive UI engine that creates real DOM nodes directly — no Virtual DOM. It uses fine-grained signals for reactivity, meaning **components run once** and only the specific DOM nodes that depend on changed signals are updated.

## Installation

```bash
bun add @hedystia/view
```

## TypeScript Configuration

Configure your `tsconfig.json` to use the `@hedystia/view` JSX runtime:

```json
{
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "@hedystia/view",
    "moduleResolution": "bundler",
    "target": "esnext",
    "module": "esnext",
    "strict": true
  }
}
```

## Use `@hedystia/view` as a React Replacement

You can alias `react` and `react-dom` to `@hedystia/view` in your package manager, similar to `preact/compat`. Components can then import from `react` and `react-dom` directly without importing `@hedystia/view` everywhere.

```json
{
  "dependencies": {
    "react": "npm:@hedystia/view",
    "react-dom": "npm:@hedystia/view"
  }
}
```

The package default export and its named exports (`createRoot`, `hydrateRoot`, `memo`, `Suspense`, hooks and the `Component` class) work through those aliases. `react/jsx-runtime`, `react/jsx-dev-runtime`, `react-dom/client` and `react-dom/server` also resolve to the matching View entry points.

With Vite, enable the aliases through the View plugin or add them with `viewAliases()`:

```ts
import { defineConfig } from "vite";
import { viewPlugin, viewAliases } from "@hedystia/view/vite";

export default defineConfig({
  // Option 1: the plugin adds all react/react-dom aliases and compiles JSX.
  plugins: [...viewPlugin({ compatAliases: true }).plugins],

  // Option 2: add the aliases manually instead.
  resolve: {
    alias: viewAliases(),
  },
});
```

## Your First Component

```tsx
import { sig, mount } from "@hedystia/view";

function Counter() {
  const [count, setCount] = sig(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>
        Increment
      </button>
    </div>
  );
}

mount(Counter, document.getElementById("root")!);
```

## Key Concepts

**Components run once.** The `Counter` function above executes a single time. After that, only the reactive expressions update the DOM.

- **Reactive text**: Pass a signal accessor like `{count}` or `{() => count()}` as a child — the runtime creates an effect that updates the text node when the signal changes.
- **Reactive style**: Use `style={() => ({ color: active() ? "red" : "blue" })}` — the function creates an effect that updates the element's style.
- **Static capture**: `{count()}` read during component execution (not inside an accessor/child function) captures the value once and never updates.

## Mounting

`mount` attaches a component to a DOM element and returns a `ViewApp` with a `dispose` method:

```tsx
import { mount } from "@hedystia/view";

const app = mount(App, document.getElementById("root")!);

// Later, to unmount:
app.dispose();
```

## Component API

For hooks, class components and element helpers, import from `@hedystia/view`:

```tsx
import { createRoot, useState } from "@hedystia/view";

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

See the **[Component API overview](/view/components/overview)** for hooks, components, rendering helpers and server streams.

## Next Steps

- **[Component API](/view/components/overview)**: Hooks, components and rendering helpers
- **[Signals](/view/signals/signals)**: `sig`, `val`, `set`, `update`, `peek`
- **[Memo](/view/signals/memo)**: Derived/computed signals
- **[Effects](/view/effects/on)**: Reactive side effects with `effect`, `on` and `once`
- **[Reactive JSX](/view/jsx/reactive)**: Patterns for reactive rendering
- **[Flow Components](/view/flow/show)**: `Show`, `For`, `Index`, `Switch`, `Portal`
- **[Data Fetching](/view/fetch/load)**: `load` and `action`
- **[Store](/view/store/store)**: Nested reactive state
- **[Lifecycle](/view/lifecycle/lifecycle)**: `onMount`, `onCleanup`, `onReady`
- **[Context](/view/context/context)**: Dependency injection with `ctx` and `use`
