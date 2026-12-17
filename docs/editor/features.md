---
title: Features
description: Snippets, Emmet, navigation, collaboration, ghost text, LSP, autosave, workspaces, frameworks, auto typings and more.
---

# Features

All features are enabled by default. Disable any feature globally with `configureEditor({ features: { ... } })`, or per editor with `editor.create(container, { features: { ... } })`. A value of `false` turns the feature off.

```ts
import { configureEditor, editor } from "@hedystia/editor";

configureEditor({
  features: {
    snippets: false,
    emmet: false,
    stickyScroll: false,
    autoTypings: false,
    collaboration: false,
    ghostText: false,
    lsp: false,
  },
});

const instance = editor.create(container, {
  features: { colorPicker: false, touchMode: false },
});
```

## Snippets and Emmet

Snippets parse `$1`, `${1:default}` and `$0` placeholders. Completion items with placeholders insert their text and select the first placeholder. Press Tab to accept a suggestion.

```ts
import { parseSnippet } from "@hedystia/editor";

parseSnippet("console.log(${1:value});$0");
// { text: "console.log(value);", tabStops: [...] }
```

Emmet expands common HTML and CSS abbreviations when you press Tab.

```ts
import { expandEmmet } from "@hedystia/editor";

expandEmmet("div.card>h2.title+button*2");
// <div class="card"><h2 class="title"></h2><button></button><button></button></div>

expandEmmet("d:f", "css"); // display: flex;
```

Call `instance.tryEmmetExpansion()` to expand the abbreviation before the cursor. Disable with `features.emmet` or `features.snippets`.

## Word wrap, guides and brackets

- `wordWrap: "on"` wraps lines. Disable with `features.wordWrap`.
- `guides.indentation` draws indent guides. Disable with `features.indentGuides`.
- `guides.bracketPairs` and `bracketPairColorization.enabled` color brackets and draw bracket guides. Disable with `features.bracketGuides`.
- `stickyScroll` shows ancestor scopes at the top. Disable with `features.stickyScroll` or `stickyScroll.enabled: false`.
- `minimap` can be clicked and dragged to scroll. Disable with `features.minimap` or `minimap.enabled: false`.

## Color picker

CSS and HTML documents get color swatches next to color values. Click a swatch to open the native color input and replace the value in place. Disable with `features.colorPicker` or `colorDecorators: false`.

## Linked editing

Set `linkedEditing: true` to highlight matching HTML and JSX tag names. Call `instance.getLinkedEditingRanges()` to get the ranges. Disable with `features.linkedEditing`.

## Accessibility, touch and Unicode

- Accessibility announces line and column in an `aria-live` region. Disable with `features.accessibility`.
- `touchMode: true` adds larger touch-friendly styling. Disable with `features.touchMode`.
- Unicode helpers handle grapheme clusters, emoji and bidirectional text.

```ts
import { graphemeLength, splitGraphemes } from "@hedystia/editor";

graphemeLength("👨‍👩‍👧‍👦a"); // 2
splitGraphemes("e\u0301"); // [{ segment: "e\u0301", index: 0 }]
```

## Large file mode

When a document has more than 3000 lines and `largeFileOptimizations` is not `false`, the editor renders only the visible viewport plus a buffer. The minimap and token work are reduced. Disable with `features.largeFileOptimizations` or `largeFileOptimizations: false`.

## Navigation and formatting

- `editor.action.formatSelection` formats the selected lines with range formatting providers or an indent fallback. Disable with `features.formatSelection`.
- `formatOnType` and on-type providers format as you type. Disable with `features.onTypeFormatting`.
- `formatOnPaste` trims pasted trailing whitespace. Disable with `features.formatSelection`.
- `editor.action.quickOutline` lists document symbols and jumps to the selected symbol.
- Code actions apply workspace edits or commands when selected.
- Folding, diagnostics, hover, references, rename and go to definition are available for TypeScript/JavaScript, JSON/JSONC, CSS, HTML, Markdown and generic providers for Python, Rust, Go, YAML, TOML, Lua, Luau, Astro and TSX.

## Autosave

```ts
import { AutosaveController } from "@hedystia/editor";

const autosave = new AutosaveController(instance.getModel(), {
  key: "my-app:draft",
  delay: 1000,
  onSave: (snapshot) => console.log(snapshot.savedAt),
});
autosave.restore();
autosave.saveNow();
autosave.dispose();
```

Disable with `features.autoSave`.

## Merge conflicts

```ts
import { MergeConflictResolver } from "@hedystia/editor";

const conflicts = new MergeConflictResolver(instance.getModel());
conflicts.getConflicts();
conflicts.nextConflict();
conflicts.resolveCurrent("ours"); // "ours" | "theirs" | "both"
conflicts.getConflictRange();
```

Disable with `features.mergeConflicts`.

## Markdown preview

```ts
import { MarkdownPreview } from "@hedystia/editor";

const preview = new MarkdownPreview(instance, { open: true });
preview.toggle();
preview.show();
preview.hide();
preview.dispose();
```

`renderMarkdown(markdown)` returns safe HTML and escapes raw HTML. Disable with `features.markdownPreview`.

## Plugins

```ts
import { PluginHost } from "@hedystia/editor";

const host = new PluginHost(instance);
host.register({
  name: "my-plugin",
  activate(context) {
    context.registerCommand("my.command", () => "done");
    const panel = document.createElement("div");
    panel.textContent = "Panel";
    context.addPanel({ id: "my-panel", title: "My Panel", element: panel });
    return () => console.log("cleaned up");
  },
});
host.dispose();
```

Disable with `features.plugins`.

## Workspace, tabs, file tree and split view

```ts
import { EditorWorkspace, TextModel, editor } from "@hedystia/editor";

const workspace = new EditorWorkspace({
  container,
  files: [
    { uri: "file:///a.ts", name: "a.ts", model: new TextModel("const a = 1;", "typescript") },
  ],
  editorFactory: (element, options) => editor.create(element, options),
});
workspace.openFile("file:///a.ts");
workspace.split();
workspace.closeFile("file:///a.ts");
workspace.serialize();
workspace.dispose();
```

Disable with `features.workspace`.

## Framework wrappers

The wrappers take the framework runtime object, so the package keeps zero dependencies.

```ts
import { createReactEditor, createVueEditor, svelteEditor } from "@hedystia/editor";

const ReactEditor = createReactEditor(React);
const VueEditor = createVueEditor(Vue);
// Svelte: <div use:svelteEditor={{ value, language: "typescript" }} />
```

Also exported: `bindEditorToElement`, `createSvelteEditor`. Disable with `features.frameworks`.

## Export and read-only viewer

```ts
import { createReadOnlyViewer, exportHtml, exportHtmlFragment, editor } from "@hedystia/editor";

exportHtml("const a = 1;", { language: "typescript", lineNumbers: true, theme: "vs-dark" });
exportHtmlFragment("const a = 1;", "typescript");
createReadOnlyViewer(container, {
  value: "Read only text",
  language: "plaintext",
  editorFactory: (element, options) => editor.create(element, options),
});
```

Disable with `features.exportHtml`.

## Collaboration and ghost text

```ts
import {
  CollaborationSession,
  GhostTextController,
  WebSocketCollaborationTransport,
  createMemoryTransportPair,
} from "@hedystia/editor";

const transport = new WebSocketCollaborationTransport({ url: "wss://example.com/collab", reconnect: true });
const session = new CollaborationSession(instance, {
  clientId: "user-1",
  name: "Ada",
  color: "#3b82f6",
  transport,
});
session.onDidChangePresence((presence) => console.log(presence));
session.getPresence();

const ghost = new GhostTextController(instance, {
  provider: async ({ prefix }) => (prefix.endsWith("con") ? "st" : null),
  debounceMs: 250,
});
await ghost.trigger();
ghost.accept(); // Tab also accepts
ghost.dismiss(); // Escape also dismisses
```

Collaboration syncs presence, remote cursors, selections and full document content with version checks. Use `createMemoryTransportPair()` for local tests. Disable with `features.collaboration` and `features.ghostText`.

## LSP client

```ts
import { LspClient } from "@hedystia/editor";

const client = new LspClient({ url: "ws://localhost:3000/lsp", reconnect: true });
await client.initialize("file:///project");
const binding = client.bindEditor(instance, "typescript");
const items = await client.complete(instance.getModel(), instance.getPosition());
await client.hover(instance.getModel(), instance.getPosition());
await client.definition(instance.getModel(), instance.getPosition());
binding.dispose();
client.dispose();
```

`LspClient` also accepts a custom `LspTransport` or a `worker`. It sends JSON-RPC with `Content-Length`, supports request timeouts, cancellation notifications, reconnects, diagnostics markers and editor model sync. Disable with `features.lsp`.

## Lazy languages and themes

```ts
import { loadLanguage, loadLanguages, registerLazyLanguage } from "@hedystia/editor";

registerLazyLanguage({
  id: "mylang",
  extensions: [".mylang"],
  load: async () => (await import("./mylang-language")).default,
});

await loadLanguage("mylang");
await loadLanguages(["mylang", "python"]);
```

Also exported: `onDidLoadLanguage`, `isLanguageLoaded`, `getLazyLanguageIds`, `registerLazyTokensProvider`, `loadTheme`, `loadLanguageJson`. Disable with `features.lazyLanguages`.

## Diff editor options

`DiffEditor` adds word-level diff, per-change accept and reject, and whitespace/case options. Disable the extra diff features with `features.diffWordLevel` and `features.diffActions`.

```ts
const diff = editor.createDiffEditor(container, {
  original: "hello world",
  modified: "hello brave world",
  ignoreAllWhitespace: false,
  ignoreCase: false,
  enableWordLevelDiff: true,
  renderActions: true,
});
diff.acceptChange(0);
diff.rejectChange(0);
diff.acceptAllChanges();
diff.rejectAllChanges();
```

`computeDiffChanges(original, modified, ignoreTrimWhitespace?, ignoreAllWhitespace?, ignoreCase?)` and `computeWordDiff(originalLine, modifiedLine)` are exported.
