---
title: API
description: Editor namespace, CodeEditor, TextModel, DiffEditor and marker APIs.
---

# API

## `editor` Namespace

Import `editor` for editor creation, models, commands, themes, markers and configuration.

```ts
import { editor } from "@hedystia/editor";

const instance = editor.create(container, options);
const diff = editor.createDiffEditor(container, options);
const model = editor.createModel("text", "plaintext", uri);
```

- Editors: `create`, `createDiffEditor`, `getEditors`, `getDiffEditors`.
- Models: `createModel`, `getModel`, `getModels`, `getModelsForLanguage`.
- Events: `onDidCreateModel`, `onWillDisposeModel`, `onDidDisposeModel`, `onDidChangeModelContent`, `onDidChangeModelLanguage`, `onDidChangeModelDecorations`, `onDidChangeModelOptions`, `onDidChangeModelMarkers`, `onDidCreateEditor`, `onDidChangeMarkers`.
- Commands and themes: `registerCommand`, `executeCommand`, `trigger`, `defineTheme`, `setTheme`, `getTheme`, `getThemeName`.
- Tokens: `tokenize`, `tokenizeLine`, `colorize`, `colorizeElement`.
- Configuration: `configure`, `getConfiguration`, `resetConfiguration`, `onDidChangeConfiguration`.
- Markers: `setModelMarkers`, `getModelMarkers`, `removeMarkers`.
- Helpers: `createWebWorker`, `getProvidersForLanguage`, `getConfigurationForModel`.

## `CodeEditor`

```ts
import { editor } from "@hedystia/editor";

const instance = editor.create(container, {
  value: "const value = 1;",
  language: "typescript",
});
```

- Text and selection: `getValue`, `setValue`, `getModel`, `setModel`, `getSelection`, `setSelection`, `getSelections`, `setSelections`, `getPosition`, `setPosition`, `getOffset`, `getSelectedText`, `executeEdits`.
- Options and layout: `getOptions`, `getOption`, `updateOptions`, `getLayoutInfo`, `layout`, `focus`, `hasTextFocus`, `hasWidgetFocus`.
- Undo and actions: `undo`, `redo`, `trigger`, `addAction`, `addCommand`, `getAction`, `getSupportedActions`.
- Decorations and markers: `deltaDecorations`, `createDecorationsCollection`, `getDecorations`, `getDecorationRange`, `getLineDecorations`, `getDecorationsInRange`, `setModelMarkers`, `getModelMarkers`, `removeMarkers`.
- Widgets and zones: `changeViewZones`, `addContentWidget`, `removeContentWidget`, `layoutContentWidget`, `addOverlayWidget`, `removeOverlayWidget`, `layoutOverlayWidget`.
- Scrolling and folding: `getScrollTop`, `setScrollTop`, `setScrollPosition`, `revealLine`, `revealLineInCenter`, `revealPosition`, `revealRange`, `fold`, `unfold`, `foldAll`, `unfoldAll`, `getFoldedRanges`.
- Find: `findNext`, `findPrevious`, `closeFind`.

Events include `onDidChangeModelContent`, `onDidChangeCursorPosition`, `onDidChangeCursorSelection`, `onDidChangeModel`, `onDidChangeModelLanguage`, `onDidChangeModelOptions`, `onDidChangeModelDecorations`, `onDidChangeDecorations`, `onDidChangeMarkers`, `onDidChangeConfiguration`, `onDidScrollChange`, `onDidFocusEditorText`, `onDidBlurEditorText`, `onDidFocusEditorWidget`, `onDidBlurEditorWidget`, `onDidPaste`, `onKeyDown`, `onKeyUp`, `onMouseDown`, `onMouseUp`, `onContextMenu`, `onDidDispose` and `onDidLayoutChange`.

## `TextModel`

```ts
import { TextModel, Range } from "@hedystia/editor";

const model = new TextModel("const value = 1;", "typescript");
model.setValue("const next = 2;");
model.applyEdits([{ range: new Range(1, 7, 1, 12), text: "next" }]);
model.getValueInRange(new Range(1, 1, 1, 6)); // "const"
```

The model provides line and position helpers, edits, undo-related versions, EOL helpers (`getEOL`, `setEOL`, `pushEOL`), `getVersionId`, `getValueLength`, find, word lookup, decorations and markers.

## `DiffEditor`

```ts
const diff = editor.createDiffEditor(container, {
  original: "one\ntwo\n",
  modified: "one\nthree\n",
  renderSideBySide: true,
});

diff.setModel(originalModel, modifiedModel);
diff.onDidUpdateDiff(() => console.log(diff.getLineChanges()));
diff.getOriginalEditor();
diff.getModifiedEditor();
diff.getDiffComputationResult();
diff.dispose();
```

Use `computeDiffChanges(original, modified, ignoreTrimWhitespace?, ignoreAllWhitespace?, ignoreCase?)` to compare text without an editor. Use `computeWordDiff(originalLine, modifiedLine)` for word-level parts. `DiffEditor` also exposes `acceptChange(index)`, `rejectChange(index)`, `acceptAllChanges()` and `rejectAllChanges()`.

## Feature Modules

- Snippets and Emmet: `parseSnippet`, `toSnippet`, `expandEmmet`, `isEmmetAbbreviation`.
- Unicode: `splitGraphemes`, `graphemeLength`, `moveOffsetByGrapheme`, `previousGraphemeRange`, `nextGraphemeRange`, `isBidirectional`.
- Markdown: `renderMarkdown`, `escapeMarkdownHtml`, `MarkdownPreview`.
- Conflicts: `parseMergeConflicts`, `resolveConflictText`, `MergeConflictResolver`.
- Productivity: `AutosaveController`, `PluginHost`, `EditorWorkspace`, `exportHtml`, `exportHtmlFragment`, `createReadOnlyViewer`, `findColors`, `formatColor`, `getColorDecorations`, `renderMarkdownPreview`, `escapeHtmlText`.
- Collaboration and AI: `CollaborationSession`, `GhostTextController`, `createMemoryTransportPair`, `WebSocketCollaborationTransport`.
- LSP: `LspClient` with `initialize`, `bindEditor`, `request`, `notify`, `onNotification`, `handleRequest`, `complete`, `hover`, `definition`, `disconnect`, `dispose`.
- Lazy loading: `registerLazyLanguage`, `registerLazyTokensProvider`, `loadLanguage`, `loadLanguages`, `isLanguageLoaded`, `getLazyLanguageIds`, `onDidLoadLanguage`, `loadTheme`, `loadLanguageJson`.
- Frameworks: `bindEditorToElement`, `createReactEditor`, `createVueEditor`, `svelteEditor`, `createSvelteEditor`.
- Auto typings: `AutoTypings`, `createAutoTypings`, `extractImportPackages`, `parsePackageJson`, `extractTypingSymbols`, `typeSourceUrl`, `typeFileUrl`, `getAutoTypingCompletions`, `getSharedTypings`, `setSharedTypings`, `clearSharedTypings`.

Every feature checks global configuration. Use `configureEditor({ features: { name: false } })` or `editor.create(container, { features: { name: false } })` to disable it. See [Features](./features) and [Auto Typings](./auto-typings).

## Theming Tokens

```ts
editor.colorize("const value = 1;", "typescript", "vs-dark");
editor.colorizeElement(element, { language: "typescript", theme: "vs-dark" });
```

`tokenize` returns `Token` objects with offsets, types and language ids.
