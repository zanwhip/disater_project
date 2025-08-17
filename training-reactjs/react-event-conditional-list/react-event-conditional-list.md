1. Event Handling in React
React provides a synthetic event system that wraps the browser's native events for consistency across different browsers. Event handlers are defined in JSX using camelCase attributes like onClick, onChange, etc.
Key Points:

Event Naming: Use camelCase (e.g., onClick instead of onclick).
Handling Events: Pass a function as the event handler, not a string.
Prevent Default Behavior: Use event.preventDefault() to stop default browser behavior (e.g., form submission).
Binding this: In class components, bind methods in the constructor or use arrow functions to ensure this refers to the component instance.
Synthetic Events: React's events are synthetic, providing a consistent interface across browsers.

Example:
function Button() {
  const handleClick = () => {
    alert('Button clicked!');
  };

  return <button onClick={handleClick}>Click me</button>;
}

2. Conditional Rendering
Conditional rendering in React allows you to render different UI elements based on certain conditions, similar to how conditionals work in JavaScript.
Key Points:

Using JavaScript Operators: Use if, ternary operators (?:), or logical && for conditional rendering.
Element Variables: Store JSX elements in variables and render them conditionally.
Prevent Rendering: Return null from a component to render nothing.
No Direct if in JSX: Since JSX is syntactic sugar for JavaScript, conditionals must be outside JSX expressions.

Example:
function Greeting({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? (
        <h1>Welcome back!</h1>
      ) : (
        <h1>Please sign up.</h1>
      )}
    </div>
  );
}

3. Rendering Lists and Keys
React makes it easy to render lists of data using JavaScript's map() function. Each list item needs a unique key prop to help React efficiently update the DOM.
Key Points:

Mapping Data to Elements: Use map() to transform an array of data into an array of JSX elements.
Keys: Assign a unique key prop to each element in a list to help React identify which items have changed, been added, or removed.
Key Best Practices: Use stable, unique identifiers (e.g., item IDs) as keys, not array indices, to avoid issues during reordering.
Avoid Using Keys for Logic: Keys are only used by React for rendering optimization, not for application logic.

Example:
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}

