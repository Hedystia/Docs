---
title: Hooks
description: Hook reference for @hedystia/view/api.
---

# Hooks

Hooks are imported from `@hedystia/view/api`. Call them inside a component function. Calling a hook gives that component its own update boundary.

## State and Values

### `useState(initial)`

Returns the current value and a setter. The initial value can be a value or a function.

```tsx
const [count, setCount] = useState(0);

<button type="button" onClick={() => setCount((value) => value + 1)}>
  {count}
</button>;
```

### `useReducer(reducer, initialArg, init?)`

Returns the current state and a dispatch function. An optional `init` function creates the initial state.

```tsx
const [items, dispatch] = useReducer(
  (state, action) => {
    if (action.type === "add") {
      return [...state, action.value];
    }
    return state;
  },
  [],
);
```

### `useRef(initial)`

Returns a stable object with a mutable `current` property.

```tsx
const input = useRef<HTMLInputElement | null>(null);
```

### `useMemo(factory, deps?)`

Runs `factory` and caches its result until a dependency changes.

```tsx
const total = useMemo(() => items.reduce((sum, item) => sum + item.price, 0), [items]);
```

### `useCallback(callback, deps?)`

Caches a callback until a dependency changes.

```tsx
const add = useCallback((value: string) => setItems((items) => [...items, value]), []);
```

### `useId()`

Returns a stable identifier string for accessibility attributes.

```tsx
const id = useId();
<label htmlFor={id}>Name</label>
<input id={id} />
```

### `useDebugValue(value, format?)`

Formats a value for debugging tools. It does not change rendering.

## Effects

### `useEffect(effect, deps?)`

Runs `effect` after commit. The effect can return a cleanup function. Cleanup runs before the next effect and on unmount.

```tsx
useEffect(() => {
  const timer = setInterval(tick, 1000);
  return () => clearInterval(timer);
}, []);
```

### `useLayoutEffect(effect, deps?)`

Runs after commit for layout work. It uses the same cleanup rules as `useEffect`.

### `useInsertionEffect(effect, deps?)`

Runs a commit effect for style or insertion work.

### `useEffectEvent(callback)`

Returns a stable callback that always calls the latest `callback` value.

```tsx
const onTick = useEffectEvent(() => {
  report(count);
});

useEffect(() => {
  const timer = setInterval(onTick, 1000);
  return () => clearInterval(timer);
}, []);
```

## Context and Stores

### `useContext(context)`

Reads the nearest provider value for a context created with `createContext`.

```tsx
const theme = useContext(ThemeContext);
```

### `useSyncExternalStore(subscribe, getSnapshot)`

Subscribes to an external store and rerenders when the snapshot changes. It unsubscribes on unmount.

```tsx
const online = useSyncExternalStore(
  (onChange) => {
    window.addEventListener("online", onChange);
    window.addEventListener("offline", onChange);
    return () => {
      window.removeEventListener("online", onChange);
      window.removeEventListener("offline", onChange);
    };
  },
  () => navigator.onLine,
);
```

## Transitions and Async

### `startTransition(callback)`

Runs a state update callback.

### `useTransition()`

Returns `[isPending, startTransition]`.

```tsx
const [isPending, startTransition] = useTransition();

startTransition(() => {
  setQuery(nextQuery);
});
```

### `useDeferredValue(value)`

Returns a deferred copy of a value.

### `use(value)`

Reads a context or waits for a promise.

- `use(context)` reads a context value.
- `use(promise)` returns the resolved value and rerenders the component when the promise settles.

```tsx
const message = use(messagePromise);
```

```tsx
function Message() {
  const text = use(loadMessage());
  return <p>{text ?? "Loading..."}</p>;
}
```
