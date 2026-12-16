---
title: Server Rendering
description: SSR helpers and HTML streams in @hedystia/view/api/server.
---

# Server Rendering

Import server helpers from `@hedystia/view/api/server`. They are also exported from `@hedystia/view/api` and the root `@hedystia/view` entry.

## `renderToString(element)`

Renders an element or component to an HTML string.

```tsx
import { createElement } from "@hedystia/view/api";
import { renderToString } from "@hedystia/view/api/server";

function Page() {
  return (
    <main>
      <h1>Hello from the server</h1>
    </main>
  );
}

const html = renderToString(createElement(Page, {}));
```

## `renderToStaticMarkup(element)`

Alias of `renderToString` for static HTML output.

```tsx
const html = renderToStaticMarkup(createElement(Page, {}));
```

## `renderToReadableStream(element)`

Returns a Web `ReadableStream<Uint8Array>` with the rendered HTML. The stream also has an `allReady` promise.

```tsx
import { renderToReadableStream } from "@hedystia/view/api/server";

const stream = renderToReadableStream(page);
await stream.allReady;

return new Response(stream, {
  headers: { "Content-Type": "text/html; charset=utf-8" },
});
```

You can read the stream directly:

```tsx
const reader = stream.getReader();
const decoder = new TextDecoder();
let html = "";

while (true) {
  const { done, value } = await reader.read();
  if (done) {
    break;
  }
  html += decoder.decode(value, { stream: true });
}
```

## `renderToPipeableStream(element, options?)`

Returns an object with `pipe(destination)` and `abort(reason?)`. Call `pipe` with a Node-style destination that has `write` and optional `end` or `destroy`.

```tsx
import { renderToPipeableStream } from "@hedystia/view/api/server";

const { pipe, abort } = renderToPipeableStream(page, {
  onShellReady() {
    // Start sending the response.
  },
  onAllReady() {
    // All content is written.
  },
  onError(error) {
    console.error(error);
  },
});

pipe(response);
```

### Options

| Option | Description |
|--------|-------------|
| `onShellReady` | Called before the HTML is written |
| `onAllReady` | Called after the HTML is written and ended |
| `onError` | Called when rendering fails or the stream is aborted |

### `abort(reason?)`

Stops the stream. A later `pipe` call ends the destination immediately.
