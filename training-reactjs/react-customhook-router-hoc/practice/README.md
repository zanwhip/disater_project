# React Advanced Concepts in Project

This document describes the purpose and implementation of several advanced React concepts used in the current project, including custom hooks, router, higher-order components (HOC), memoization, and `forwardRef`.

---

## 1. Custom Hooks

### What is it?

Custom hooks are JavaScript functions that start with `use` and allow you to extract and reuse logic across components.

### In Use:

#### `useDebouncedValue`

* **File**: `src/hooks/useDebouncedValue.js`
* **Purpose**: Debounces the input search value to reduce API calls during rapid typing.

#### `useFetchProduct`

* **File**: `src/hooks/useFetchProduct.js`
* **Purpose**: Fetches products from the API and filters them by the search keyword.

### Why?

To avoid duplicating fetch and debounce logic in multiple components.

---

## 2. React Router (`react-router-dom`)

### What is it?

Routing enables displaying different components based on the URL path.

### In Use:

* Dynamic route: `/product/:id`
* `useParams`: To extract the `id` from the URL.
* Router is configured using `createBrowserRouter` and `RouterProvider`.

### Why?

To create a separate product detail page with dynamic IDs passed through the route.

---

## 3. HOC – Higher Order Component

### What is it?

A function that takes a component and returns a new component with additional behavior.

### In Use:

#### `withLoading`

* **File**: `src/hoc/withLoading.jsx`
* **Purpose**: Wraps components to show a loading message while data is being fetched.

```js
export default function withLoading(Component) {
  return function WithLoadingComponent({ loading, ...props }) {
    if (loading) return <p>Loading...</p>;
    return <Component {...props} />;
  };
}
```

### Why?

To abstract and reuse the loading UI logic.

---

## 4. memo

### What is it?

`React.memo` prevents unnecessary re-renders by memoizing the component unless props change.

### In Use:

#### `ProductItem`

* **File**: `src/components/ProductItem.jsx`
* **Usage**:

```js
export default memo(ProductItem);
```

### Why?

`ProductItem` is used in a list and should only re-render when its props change.

---

## 5. forwardRef

### What is it?

Enables passing a `ref` through a component to a DOM node.

### In Use:

#### `MyInput`

* **File**: `src/components/MyInput.jsx`
* **Usage**:

```js
const MyInput = forwardRef((props, ref) => (
  <input ref={ref} {...props} />
));
```

### Why?

Allows parent components to directly interact with the input DOM element.

