---
title: Components
description: Component and element helpers in @hedystia/view/api.
---

# Components

All components and helpers are imported from `@hedystia/view/api`.

## Elements

### `createElement(type, props?, ...children)`

Creates a View element without JSX.

```tsx
const button = createElement("button", { type: "button" }, "Save");
```

### `createFactory(type)`

Returns a function that calls `createElement` with a fixed type.

```tsx
const createButton = createFactory("button");
const button = createButton({ type: "button" }, "Save");
```

### `cloneElement(element, props?, ...children)`

Copies an element and replaces or adds props and children.

```tsx
const styled = cloneElement(button, { className: "primary" });
```

### `createRef()`

Returns a ref object with `current` set to `null`.

```tsx
const ref = createRef<HTMLInputElement>();
```

### Element checks

- `isValidElement(value)`: Checks for a created element or native node.
- `isElement(value)`: Alias check for an element.
- `isFragment(value)`: Checks for a Fragment result.
- `isMemo(value)`: Checks for a `memo` component.

## Fragments and Strict Mode

- `Fragment`: Groups children without adding a wrapper element.
- `StrictMode`: Component marker that renders its children directly.

```tsx
<Fragment>
  <p>First</p>
  <p>Second</p>
</Fragment>
```

## `memo(component, compare?)`

Wraps a component to mark it as memoized. The optional compare function is stored on the wrapper.

```tsx
const Row = memo(({ label }: { label: string }) => <li>{label}</li>);
```

## `forwardRef(render)`

Passes a ref to a child component. The render function receives `(props, ref)`.

```tsx
const Input = forwardRef<HTMLInputElement, { label: string }>((props, ref) => (
  <label>
    {props.label}
    <input ref={ref} />
  </label>
));
```

## `lazy(loader)`

Loads a component asynchronously. While the loader is pending, the nearest `Suspense` shows its fallback. When the loader resolves, the loaded component renders.

```tsx
const Profile = lazy(() => import("./Profile"));

<Suspense fallback={<p>Loading profile...</p>}>
  <Profile />
</Suspense>;
```

## `Suspense`

Shows `fallback` while a lazy child is loading, then replaces the fallback with the loaded children.

```tsx
<Suspense fallback={<p>Loading...</p>}>
  <LazyPage />
</Suspense>
```

`children` can also be a function when used with View flow rendering:

```tsx
<Suspense fallback={<p>Loading...</p>}>{() => <LazyPage />}</Suspense>
```

## Context

### `createContext(defaultValue?)`

Creates a context with `Provider` and `Consumer` components.

```tsx
const Theme = createContext("light");

<Theme.Provider value="dark">
  <Child />
</Theme.Provider>;
```

`Theme.Consumer` accepts a render function:

```tsx
<Theme.Consumer>
  {(value) => <p>Theme: {value}</p>}
</Theme.Consumer>
```

Use `useContext(Theme)` inside function components.

## Portals

### `createPortal(children, container)`

Renders children into another element outside the normal parent element.

```tsx
createPortal(<div class="toast">Saved</div>, document.body);
```

## Class Components

### `Component`

Base class with `props`, `state`, `setState` and `forceUpdate`.

```tsx
class Counter extends Component<{}, { count: number }> {
  state = { count: 0 };

  render() {
    return (
      <button type="button" onClick={() => this.setState({ count: this.state.count + 1 })}>
        {this.state.count}
      </button>
    );
  }
}
```

Supported lifecycle methods include `componentDidMount`, `componentDidUpdate`, `componentWillUnmount`, `shouldComponentUpdate`, `getDerivedStateFromProps` and `contextType`.

### `PureComponent`

Extends `Component` with a shallow comparison in `shouldComponentUpdate`.

## `Children`

Helpers for reading and transforming children:

| Helper | Description |
|--------|-------------|
| `Children.map(children, fn, context?)` | Maps each child and returns an array |
| `Children.forEach(children, fn, context?)` | Visits each child |
| `Children.count(children)` | Counts non-empty children |
| `Children.only(children)` | Returns the single child or throws |
| `Children.toArray(children)` | Returns a flat array of children |
