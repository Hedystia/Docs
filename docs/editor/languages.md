---
title: Languages
description: Built-in languages, tokenization, language services and custom language registration.
---

# Languages

The package includes tokenizers and language services without external dependencies.

## Built-in Languages

Use `language` with one of these language ids:

- JavaScript, JSX and TypeScript (`javascript`, `typescript`)
- TSX (`tsx`)
- JSON (`json`) and JSON with Comments (`jsonc`)
- HTML, CSS and Markdown
- Python (`python`), shell, SQL
- YAML (`yaml`), YML (`yml`) and XML
- C, C++, C#, Java, Go, Rust (`rust`), PHP, Ruby, Kotlin, Swift, Scala and Dart
- Lua (`lua`) and Luau (`luau`)
- Perl, R, PowerShell, Dockerfile, INI and TOML (`toml`)
- GraphQL, Protocol Buffers, LaTeX, Vue, Svelte, Handlebars and Astro (`astro`)
- Julia, Elixir, Erlang, Haskell, Clojure, Diff, Makefile and plain text (`plaintext`)

Map a file name to an id with `languages.languageIdForFile`:

```ts
import { languages } from "@hedystia/editor";

languages.languageIdForFile("main.ts"); // "typescript"
languages.languageIdForFile("App.tsx"); // "tsx"
languages.languageIdForFile("main.py"); // "python"
languages.languageIdForFile("main.rs"); // "rust"
languages.languageIdForFile("Cargo.toml"); // "toml"
languages.languageIdForFile("config.yml"); // "yml"
languages.languageIdForFile("tsconfig.jsonc"); // "jsonc"
languages.languageIdForFile("init.lua"); // "lua"
languages.languageIdForFile("init.luau"); // "luau"
languages.languageIdForFile("App.astro"); // "astro"
```

## Built-in Services

- TypeScript and JavaScript: completions, snippets, hover, formatting, diagnostics, document symbols, definitions, references, rename, signature help and code actions.
- JSON and JSONC: validation, completions, hover, formatting and document symbols. JSONC validation accepts comments and trailing commas.
- CSS: property and value completions, hover and color information.
- HTML: tag and attribute completions and hover.
- Markdown: snippet completions and heading/code-fence folding.

## Register a Custom Language

```ts
import { editor, languages } from "@hedystia/editor";

languages.register({ id: "myLang", extensions: [".mine"], aliases: ["Mine"] });
languages.setMonarchTokensProvider("myLang", {
  keywords: ["let", "return"],
  tokenizer: {
    root: [
      [/\/\/.*$/, "comment"],
      [/"(?:[^"\\]|\\.)*"/, "string"],
      [/\b\d+(?:\.\d+)?\b/, "number"],
      [/\b[a-zA-Z_]\w*\b/, { cases: { "@keywords": "keyword", "@default": "identifier" } }],
      [/[{}()[\]]/, "@brackets"],
      [/[;,.]/, "delimiter"],
      [/\s+/, "white"],
    ],
  },
});

const tokens = editor.tokenize("let value = 1;", "myLang");
```

Remove a language with the returned disposable from `languages.register(...)`.

## Register Services

Register providers for completions, hover, formatting, diagnostics, definitions, references, rename, signature help, code actions, document symbols, semantic tokens, inlay hints, folding, links and highlights.

```ts
const disposable = languages.registerCompletionItemProvider("myLang", {
  triggerCharacters: ["."],
  provideCompletionItems(model, position) {
    return {
      suggestions: [
        {
          label: "value",
          kind: 18,
          insertText: "value",
        },
      ],
    };
  },
});
```

See [Configuration](./configuration) to disable languages or individual services.
