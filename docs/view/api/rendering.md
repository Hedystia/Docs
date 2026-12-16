---
title: Rendering APIs
description: Client rendering helpers in @hedystia/view/api.
---

# Rendering APIs

These helpers are available from `@hedystia/view/api`, `@hedystia/view/api/render` and `@hedystia/view/api/client`.

## `render(element, container)`

Clears `container` and renders an element or component into it.

```tsx
import { createElement, render } from "@hedystia/view/api";

function App() {
  return <h1>Hello</h1>;
}

render(createElement(App, {}), document.getElementById("root")!);
```

## `hydrate(element, container)`

Adopts compatible server-rendered nodes in `container` and connects the element or component to them.

## `createRoot(container)`

Creates a root object with `render` and `unmount` methods.

```tsx
import { createRoot } from "@hedystia/view/api/client";

const root = createRoot(document.getElementById("root")!);
root.render(<App />);
root.unmount();
```

## `hydrateRoot(container, children)`

Hydrates `container` with `children` and returns a root object.

```tsx
import { hydrateRoot } from "@hedystia/view/api/client";

const root = hydrateRoot(document.getElementById("root")!, <App />);
```

## `unmountComponentAtNode(container)`

Runs component cleanups and removes rendered nodes from `container`. Returns `true` when content was removed.

```tsx
if (unmountComponentAtNode(container)) {
  // container is empty
}
```

## DOM Helpers

### `findDOMNode(component)`

Returns the first rendered element or node for a component instance or native node, or `null` when nothing is mounted.

### `flushSync(callback)`

Runs `callback` synchronously.

### `unstable_batchedUpdates(callback)`

Runs `callback` as one update batch.

## `version`

The exported component API version string.

## Compatibility Exports

The component API entry also exports `mount`, `mountView` and `hydrateView` for View mounting. Existing View flow components remain available as `ViewPortal` and `Portal` from the API entry when needed.

## Server Rendering

Server helpers are available from `@hedystia/view/api/server` and `@hedystia/view/api`:

- `renderToString(element)`
- `renderToStaticMarkup(element)`
- `renderToReadableStream(element)`
- `renderToPipeableStream(element, options?)`

See **[Server Rendering](/view/api/server)** for details.
