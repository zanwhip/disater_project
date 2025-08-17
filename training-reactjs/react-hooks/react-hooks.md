React Hooks Explained
This document provides a detailed explanation of key React Hooks: useState, useEffect, useRef, useLayoutEffect, useCallback, useMemo, useReducer, useContext, and useImperativeHandle. Each section includes the purpose, usage, examples, and important notes, based on the official React documentation and best practices from the community.

1. useState
Purpose
Manages state in functional components, allowing components to be reactive to state changes.
Usage

Syntax: const [state, setState] = useState(initialState);
state: Current state value.
setState: Function to update state, accepts a new value or a callback function.
initialState: Initial value or a function returning the initial value (lazy initialization).

Example
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

Notes

Unlike class components, setState does not merge objects. Manually merge when updating object state:setState(prevState => ({ ...prevState, key: newValue }));


Avoid calling setState in loops or conditionals to prevent infinite loops.
Use a function for initialState for expensive computations:const [state, setState] = useState(() => expensiveComputation());




2. useEffect
Purpose
Handles side effects (e.g., API calls, event subscriptions, DOM updates) in functional components.
Usage

Syntax: useEffect(() => { /* effect */ }, [dependencies]);
Runs after render if dependencies change.
Optionally returns a cleanup function, executed before the next effect or on unmount.

Example
import React, { useState, useEffect } from 'react';

function DataFetcher() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('https://api.example.com/data')
      .then(response => response.json())
      .then(data => setData(data));

    return () => console.log('Cleanup effect');
  }, []); // Runs once on mount

  return <div>{data ? data.name : 'Loading...'}</div>;
}

Notes

Empty dependency array ([]) means the effect runs only on mount/unmount.
Omitting the dependency array causes the effect to run after every render.
Always include a cleanup function to prevent memory leaks (e.g., canceling timers or subscriptions).
Keep effect logic simple; extract complex logic into separate functions.


3. useRef
Purpose
Creates a mutable reference that persists across renders without triggering re-renders. Commonly used for DOM access or storing values.
Usage

Syntax: const ref = useRef(initialValue);
ref.current: Holds the mutable value, which can be updated without re-rendering.

Example
import React, { useRef } from 'react';

function TextInput() {
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

Notes

useRef does not notify when .current changes.
Useful for storing previous values or non-reactive data:const prevValueRef = useRef();
useEffect(() => {
  prevValueRef.current = value;
}, [value]);




4. useLayoutEffect
Purpose
Similar to useEffect, but runs synchronously after DOM updates, before the browser paints. Ideal for DOM measurements.
Usage

Syntax: useLayoutEffect(() => { /* effect */ }, [dependencies]);
Use for operations requiring immediate DOM access (e.g., measuring layout).

Example
import React, { useLayoutEffect, useRef } from 'react';

function MeasureElement() {
  const divRef = useRef(null);

  useLayoutEffect(() => {
    const { height } = divRef.current.getBoundingClientRect();
    console.log('Height:', height);
  }, []);

  return <div ref={divRef}>Measure me</div>;
}

Notes

Use useLayoutEffect sparingly as it blocks painting; prefer useEffect for most cases.
Avoid in server-side rendering (SSR) to prevent warnings; use useEffect instead.
Ensure cleanup functions are provided if needed.


5. useCallback
Purpose
Memoizes a function to prevent unnecessary re-creation across renders, optimizing performance when passing callbacks to memoized child components.
Usage

Syntax: const memoizedCallback = useCallback(() => { /* function */ }, [dependencies]);
Returns a memoized function that only changes if dependencies change.

Example
import React, { useState, useCallback } from 'react';

function Child({ onClick }) {
  console.log('Child rendered');
  return <button onClick={onClick}>Click me</button>;
}

function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log('Button clicked');
  }, []);

  return (
    <div>
      <Child onClick={handleClick} />
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
    </div>
  );
}

Notes

Use useCallback with React.memo for child components to avoid unnecessary renders.
Overusing useCallback can complicate code without significant performance gains.


6. useMemo
Purpose
Memoizes a computed value to avoid expensive calculations on every render.
Usage

Syntax: const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
Recomputes only when dependencies change.

Example
import React, { useState, useMemo } from 'react';

function ExpensiveComponent() {
  const [count, setCount] = useState(0);

  const expensiveValue = useMemo(() => {
    return Array(1000000).fill().reduce((sum, _) => sum + 1, 0);
  }, []);

  return (
    <div>
      <p>Expensive Value: {expensiveValue}</p>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
    </div>
  );
}

Notes

Use useMemo for computationally expensive operations only.
Avoid overusing to prevent memory overhead.


7. useReducer
Purpose
Manages complex state logic, an alternative to useState when state transitions are complex or involve multiple actions.
Usage

Syntax: const [state, dispatch] = useReducer(reducer, initialState);
reducer: Function (state, action) => newState to handle state updates.
dispatch: Sends actions to the reducer.

Example
import React, { useReducer } from 'react';

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>Increment</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>Decrement</button>
    </div>
  );
}

Notes

Ideal for complex state logic or when actions are interdependent.
Can be combined with useContext for global state management.
Keep reducers pure and avoid complex logic; split into smaller functions if needed.


8. useContext
Purpose
Accesses data from a React Context without prop drilling.
Usage

Syntax: const value = useContext(MyContext);
MyContext: Context created with React.createContext.

Example
import React, { useContext, createContext } from 'react';

const ThemeContext = createContext(null);

function ThemedComponent() {
  const theme = useContext(ThemeContext);
  return <div>Theme: {theme}</div>;
}

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <ThemedComponent />
    </ThemeContext.Provider>
  );
}

Notes

Ensure the Provider wraps the component tree using useContext.
Avoid overuse to maintain code clarity.
Context changes trigger re-renders for consuming components.


9. useImperativeHandle
Purpose
Customizes the ref exposed by a component when using forwardRef, allowing controlled access to child component methods.
Usage

Syntax: useImperativeHandle(ref, createHandle, [dependencies]);
Typically used with forwardRef.

Example
import React, { useRef, useImperativeHandle, forwardRef } from 'react';

const FancyInput = forwardRef((props, ref) => {
  const inputRef = useRef();

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
    clear: () => (inputRef.current.value = ''),
  }));

  return <input ref={inputRef} />;
});

function App() {
  const inputRef = useRef();

  return (
    <div>
      <FancyInput ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
      <button onClick={() => inputRef.current.clear()}>Clear</button>
    </div>
  );
}


Summary

useState: Simple state management.
useEffect: Handles side effects, asynchronous.
useRef: Persistent references without re-renders.
useLayoutEffect: Synchronous side effects for layout.
useCallback: Memoizes functions for optimization.
useMemo: Memoizes values for optimization.
useReducer: Manages complex state with reducers.
useContext: Accesses context for shared data.
useImperativeHandle: Customizes ref behavior.

