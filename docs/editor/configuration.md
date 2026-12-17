---
title: Configuration
description: Configure editor features, language services, themes and workers.
---

# Configuration

Use `configureEditor` to change defaults and switch features or built-in language services on and off. Configuration is global and providers read it live.

```ts
import { configureEditor, getEditorConfig, resetEditorConfig } from "@hedystia/editor";

configureEditor({
  defaultTheme: "vs-dark",
  defaultLanguage: "typescript",
  features: {
    minimap: true,
    folding: true,
    find: true,
    replace: true,
    suggest: true,
    quickSuggestions: true,
    hover: true,
    diagnostics: true,
    formatting: true,
    contextMenu: true,
    autoClosing: true,
    multiCursor: true,
    colorDecorators: true,
  },
  languages: {
    disabled: ["latex"],
    typescript: {
      enabled: true,
      diagnostics: true,
      completions: true,
      hover: true,
      format: true,
      documentSymbols: true,
      definitions: true,
      references: true,
      rename: true,
      signatureHelp: true,
      codeActions: true,
      snippets: true,
    },
    json: { validation: true, completions: true, hover: true, format: true },
    css: { completions: true, hover: true, colors: true },
    html: { completions: true, hover: true, autoClosing: true },
    markdown: { completions: true, folding: true },
  },
});

getEditorConfig();
resetEditorConfig();
```

The `editor` namespace exposes the same helpers:

```ts
import { editor } from "@hedystia/editor";

editor.configure({ features: { minimap: false } });
editor.getConfiguration();
editor.onDidChangeConfiguration(() => console.log("configuration changed"));
editor.resetConfiguration();
```

## Themes

```ts
import { editor } from "@hedystia/editor";

editor.defineTheme("my-theme", {
  base: "vs-dark",
  inherit: true,
  rules: [{ token: "keyword", foreground: "C586C0" }],
  colors: { "editor.background": "#1e1e1e" },
});

editor.setTheme("my-theme");
editor.getThemeName(); // "my-theme"
editor.setTheme("vs-dark");
```

Built-in themes are `vs`, `vs-dark`, `hc-black` and `hc-light`.

## Editor Options

Pass options to `editor.create` or change them with `updateOptions`:

```ts
const instance = editor.create(container, {
  value: "",
  language: "javascript",
  theme: "vs-dark",
  readOnly: false,
  minimap: { enabled: true },
  lineNumbers: "on",
  folding: true,
  wordWrap: "off",
  tabSize: 2,
  insertSpaces: true,
  fontSize: 14,
  fontFamily: "monospace",
  automaticLayout: true,
});

instance.updateOptions({ tabSize: 4, readOnly: true });
```

`tabSize` and `insertSpaces` set the model options for a new editor. They do not change a model passed with `model`.

## Commands and Actions

```ts
import { KeyMod, editor } from "@hedystia/editor";

const saveId = instance.addCommand(KeyMod.CtrlCmd | 49, () => {
  console.log("save");
});

editor.registerCommand("my.action", () => "done");
editor.executeCommand("my.action"); // "done"
instance.trigger("api", "editor.action.formatDocument");
```

Use `instance.addAction` to add an action with an id and label. Trigger it with `instance.trigger("api", id)`.

## Web Workers

```ts
const worker = editor.createWebWorker({ moduleId: "my-worker", label: "My Worker" });
worker.onMessage((message) => console.log(message));
worker.postMessage({ method: "ping" });
worker.dispose();
```

When no `Worker` implementation is available, the proxy queues messages and returns a fallback response.
