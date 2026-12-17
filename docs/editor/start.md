---
title: Getting Started
description: Create an editor, load models and listen to changes with @hedystia/editor.
---

# Getting Started

`@hedystia/editor` is a browser code editor with models, languages, themes, decorations, find and replace, folding, completions, diagnostics and diff editing. It has zero runtime dependencies.

## Installation

```bash
bun add @hedystia/editor
```

## Create an Editor

```ts
import { editor } from "@hedystia/editor";

const instance = editor.create(document.getElementById("editor")!, {
  value: "const answer = 42;\nconsole.log(answer);",
  language: "typescript",
  theme: "vs-dark",
  automaticLayout: true,
});

instance.onDidChangeModelContent(() => {
  console.log(instance.getValue());
});

instance.focus();
```

The container must have a size. Use `automaticLayout: true` or call `instance.layout()` after the container changes size.

## Models

Models hold text, language, options, decorations and markers. Reuse a model with `editor.getModel(uri)` or share it between editors.

```ts
import { Uri, editor } from "@hedystia/editor";

const uri = Uri.parse("file:///src/main.ts");
const model = editor.createModel("export const ready = true;", "typescript", uri);

editor.getModel(uri) === model; // true
editor.getModels(); // [model]
```

## Listen to Events

```ts
const subscriptions = [
  instance.onDidChangeModelContent((event) => console.log(event.changes)),
  instance.onDidChangeCursorPosition((event) => console.log(event.position)),
  instance.onDidChangeCursorSelection((event) => console.log(event.selection)),
  instance.onDidScrollChange((event) => console.log(event.scrollTop)),
  instance.onDidFocusEditorText(() => console.log("focused")),
];

subscriptions.forEach((subscription) => subscription.dispose());
```

## Update and Clean Up

```ts
instance.updateOptions({ fontSize: 16, readOnly: true });
instance.setPosition({ lineNumber: 1, column: 7 });
instance.setSelection({ startLineNumber: 1, startColumn: 1, endLineNumber: 1, endColumn: 6 });
instance.setValue("const next = 1;");
instance.dispose();
```

Dispose editors and models when you remove them from the page. Dispose listeners and returned subscriptions when they are no longer needed.

## Diff Editor

```ts
const diff = editor.createDiffEditor(document.getElementById("diff")!, {
  original: "one\ntwo\n",
  modified: "one\nthree\n",
  language: "plaintext",
  automaticLayout: true,
});

diff.onDidUpdateDiff(() => {
  console.log(diff.getLineChanges());
});

diff.dispose();
```

Next: [Languages](./languages), [Features](./features), [Auto Typings](./auto-typings), [Configuration](./configuration), [API](./api).
