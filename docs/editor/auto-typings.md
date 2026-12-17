---
title: Auto Typings
description: Automatic TypeScript declaration loading for imports, modeled after auto-typings libraries.
---

# Auto Typings

`AutoTypings` loads TypeScript declaration files for packages imported in an editor. It scans `import`, `export ... from`, dynamic `import()` and `require()` statements, reads `package.json` from jsDelivr or unpkg, downloads `.d.ts` files and publishes their symbols to the built-in TypeScript/JavaScript completions and hover.

It is an independent implementation with zero runtime dependencies. Disable it with `features.autoTypings`, or set `languages.typescript.enabled: false` to disable the whole service.

## Quick start

```ts
import { AutoTypings, editor } from "@hedystia/editor";

const instance = editor.create(container, {
  value: 'import { debounce } from "lodash-es";',
  language: "typescript",
});

const typings = await AutoTypings.create(instance.getModel(), {
  registry: "jsdelivr",
  versions: { "lodash-es": "4.17.21" },
  onlySpecifiedPackages: ["lodash-es"],
  cache: new Map(),
  onLoaded(packageName, source) {
    console.log("loaded types for", packageName);
  },
  onError(error) {
    console.warn(error.message);
  },
});
```

## Options

| Option | Type | Description |
| --- | --- | --- |
| `registry` | `"jsdelivr" \| "unpkg"` | CDN used to fetch package metadata and declarations. Default is `jsdelivr`. |
| `versions` | `Record<string, string>` | Pin package versions when imports do not include one. |
| `cache` | `Map<string, string>` | Share downloaded files between editors. Cache keys are URLs; loaded declarations also use `hedystia-autotypings:<package>`. |
| `fetch` | `typeof fetch` | Custom fetch function for proxies, tests or offline data. |
| `onlySpecifiedPackages` | `string[]` | Limit loading to these package names. |
| `source` | `string` | Reserved custom source base. |
| `fileRootPath` | `string` | Reserved prefix for file paths. |
| `log` | `(message: string) => void` | Diagnostic logger. |
| `onError` | `(error: Error) => void` | Called for fetch or parse errors. |
| `onLoaded` | `(packageName: string, source: string) => void` | Called after a package declaration loads. |

## Methods

- `AutoTypings.create(model, options?)`: create an instance and run the first scan.
- `scan()`: scan current imports and load declarations.
- `getTypeSource()`: get `{ [packageName]: declarationSource }`.
- `getLoadedPackages()`: get loaded package names.
- `addDeclaration(packageName, source)`: add or replace a declaration manually.
- `loadFromCache()`: load declarations saved in the cache.
- `onDidLoadTypes(listener)`: observe new declarations.
- `dispose()`: stop scanning and clear listeners.

Helpers are exported for custom integrations: `extractImportPackages`, `parsePackageJson`, `extractTypingSymbols`, `typeSourceUrl`, `typeFileUrl`, `getAutoTypingCompletions`, `getSharedTypings`, `setSharedTypings`, `clearSharedTypings`, `createAutoTypings`.

## How it resolves packages

1. Extract package names from imports. Relative paths, URLs and `node:` imports are skipped.
2. Read `https://cdn.jsdelivr.net/npm/<name>@<version>/package.json` or the unpkg equivalent.
3. Choose the entry from `types`, `typings`, `main` or `index.d.ts`.
4. Download the declaration file and its `dependencies`.
5. Parse declarations into completion and hover symbols for TypeScript, JavaScript, JSX and TSX.

```ts
import { getAutoTypingCompletions } from "@hedystia/editor";

getAutoTypingCompletions(); // [{ name, signature, packageName }, ...]
```

## Disable auto typings

```ts
import { configureEditor, createAutoTypings } from "@hedystia/editor";

configureEditor({ features: { autoTypings: false } });
createAutoTypings(model); // null

const instance = editor.create(container, { features: { autoTypings: false } });
```
