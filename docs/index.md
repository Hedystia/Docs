---
title: Hedystia - TypeScript Ecosystem for APIs, Data and UI
layout: page
sidebar: false
description: "Build with Hedystia's TypeScript ecosystem: database ORM, reactive UI, routing, query caching, HTTP server, typed clients, validation and integrations."
head:
  - - meta
    - property: og:title
      content: Hedystia - TypeScript Ecosystem for APIs, Data and UI
  - - meta
    - name: description
      content: A TypeScript ecosystem for your data, interfaces and APIs. Discover the ORM, View, Router, Query, HTTP server, typed clients, validation and integrations.
  - - meta
    - property: og:description
      content: Choose independent TypeScript packages for databases, reactive interfaces, routing, caching and APIs. Explore the complete Hedystia ecosystem.
---

<script setup>
import Landing from './components/landing/landing.vue'
import { blogs } from './data/blogs'
</script>

<Landing :latest-blog="blogs[0]">
  <template #hero-code>

```ts
import { database, integer, table, varchar } from "@hedystia/db";

const users = table("users", {
  id: integer().primaryKey().autoIncrement(),
  name: varchar(80).notNull(),
});

const db = database({
  schemas: { users },
  database: "sqlite",
  connection: { filename: "./app.db" },
  syncSchemas: true,
});

await db.initialize();
await db.users.insert({ name: "Ada" });
```

  </template>

  <template #view-code>

```tsx
import { sig, val, set } from "@hedystia/view";

export default function Counter() {
  const count = sig(0);

  return (
    <button onClick={() => set(count, val(count) + 1)}>
      Count: {() => val(count)}
    </button>
  );
}
```

  </template>

  <template #router-code>

```tsx
import { createRoute, createRouter } from "@hedystia/router";

const user = createRoute("/users/$id", {
  loader: ({ params }) => ({ name: params.id }),
  component: ({ data }) => <h1>{() => data().name}</h1>,
});

const router = createRouter({
  routes: [user],
  viewTransitions: true,
});

router.mount(document.getElementById("app")!);
await router.navigate({
  to: "/users/$id",
  params: { id: "Ada" },
});
```

  </template>

  <template #server-code>

```ts
import { Hedystia, h } from "hedystia";

export const app = new Hedystia().post(
  "/users",
  ({ body }) => ({ id: 1, name: body.name }),
  {
    body: h.object({ name: h.string() }),
    response: h.object({
      id: h.number(),
      name: h.string(),
    }),
  },
);

app.listen(3000);
```

  </template>

  <template #client-code>

```ts
import { createClient } from "@hedystia/client";
import type { app } from "./server";

const client = createClient<typeof app>("http://localhost:3000");

const { data, error } = await client.users.post({
  body: { name: "Ada" },
});
```

  </template>
</Landing>
