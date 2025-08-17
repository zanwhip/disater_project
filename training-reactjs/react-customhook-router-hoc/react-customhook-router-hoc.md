1. Custom Hooks
Custom Hooks are a way to reuse stateful logic across components in React. They are JavaScript functions that start with "use" and can use other React Hooks.
Key Features:

Name starts with "use" (convention).
Can contain state, effects, or other hooks.
Separates logic from UI, improving readability and reusability.
Can accept parameters and return values (state, functions, etc.).

Example:
import { useState, useEffect } from 'react';

function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: undefined,
    height: undefined,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }
    
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
}

Usage:
function MyComponent() {
  const { width, height } = useWindowSize();
  return <div>Window size: {width}x{height}</div>;
}

Note: Custom Hooks do not share state between components; each call creates a separate instance.

2. React Router DOM
React Router DOM is a popular routing library for React applications, enabling navigation and rendering components based on the URL.
Main Components:

BrowserRouter: Wraps the application to enable routing.
Routes/Route: Define routes and their corresponding components.
Link/NavLink: Create navigation links without reloading the page.
useNavigate: Hook for programmatic navigation.
useParams: Hook to extract URL parameters.

Basic Example:
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

Useful Hooks:

useNavigate: Programmatic navigation (e.g., navigate('/home')).
useParams: Extract parameters from the URL (e.g., /user/:id).
useLocation: Access current location info (pathname, search, etc.).

Note: Use React Router v6 for modern APIs and better performance.

3. Higher-Order Component (HOC)
An HOC is a function that takes a component and returns a new component with enhanced functionality. It enables logic reuse without modifying the original component.
Structure:
const withEnhancement = (WrappedComponent) => {
  return function EnhancedComponent(props) {
    // Additional logic
    return <WrappedComponent {...props} />;
  };
};

Example:
function withLogging(WrappedComponent) {
  return function EnhancedComponent(props) {
    useEffect(() => {
      console.log('Component rendered:', WrappedComponent.name);
    }, []);
    return <WrappedComponent {...props} />;
  };
}

const MyComponent = ({ name }) => <div>Hello, {name}!</div>;
const EnhancedComponent = withLogging(MyComponent);

Use Cases:

Add features like authentication, logging, or data handling.
Reuse logic across components.

Note: HOCs can complicate code structure; consider Custom Hooks as an alternative when possible.

4. Memo
React.memo is an HOC that prevents a component from re-rendering if its props remain unchanged, optimizing performance.
Usage:
import { memo } from 'react';

const MyComponent = memo(({ name }) => {
  console.log('Rendering MyComponent');
  return <div>Hello, {name}!</div>;
});

When to Use:

Components with expensive rendering (complex UI, heavy computations).
Props that rarely change or remain the same across renders.

Note:

Performs shallow comparison of props.
Combine with useMemo or useCallback for optimizing object or function props.


5. forwardRef
forwardRef allows passing a ref from a parent component to a child component, typically used with inputs or DOM elements.
Example:
import { forwardRef } from 'react';

const MyInput = forwardRef((props, ref) => {
  return <input ref={ref} {...props} />;
});

function Parent() {
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <MyInput ref={inputRef} />
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

Use Cases:

Direct access to DOM elements.
Integration with third-party libraries requiring refs.

Note: Combine with useImperativeHandle to control what the ref can access.

6. Code Splitting
Code splitting is a technique to split JavaScript code into smaller chunks, loading only what's needed to improve page load performance.
Implementation:

Use React.lazy and Suspense for dynamic component loading.
Works with Webpack or other build tools.

Example:
import { lazy, Suspense } from 'react';

const LazyComponent = lazy(() => import('./LazyComponent'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LazyComponent />
    </Suspense>
  );
}

