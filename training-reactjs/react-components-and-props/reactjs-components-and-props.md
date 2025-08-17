1. Components in ReactJS
Components are the building blocks of a React application, allowing the UI to be split into independent, reusable pieces. There are two main types of components:

Function Components: Defined as JavaScript functions, simple and commonly used.function Welcome() {
  return <h1>Hello, World!</h1>;
}


Class Components: Defined using ES6 classes, often used for managing state or lifecycle methods (less common in modern React).class Welcome extends React.Component {
  render() {
    return <h1>Hello, World!</h1>;
  }
}


Key Features:
Components can be nested, reused, and receive data via props.
Each component is an independent unit, making code easier to manage and maintain.



2. JSX Syntax
JSX (JavaScript XML) is a syntax extension that allows writing HTML-like code within JavaScript to describe the UI.

Syntax:
JSX resembles HTML but is compiled into JavaScript.
Example:const element = <h1>Hello, {name}!</h1>;


Here, {name} embeds a JavaScript expression in JSX.


Rules:
Must have a single parent element or use <React.Fragment> (or <>) to wrap multiple elements.
Attributes use camelCase (e.g., className instead of class).
JSX is not HTML; it compiles to React.createElement function calls.



3. Props
Props (properties) are used to pass data from a parent component to a child component, enabling flexibility and reusability.

Usage:
Props are passed like HTML attributes:function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}
// Usage:
<Welcome name="Alice" />


Props are read-only and cannot be modified in the child component.


Default Props:
Set default values for props:Welcome.defaultProps = {
  name: "Guest"
};




Props Destructuring:
Directly access props in a function:function Welcome({ name }) {
  return <h1>Hello, {name}!</h1>;
}





4. State
State is a component's internal data used to manage dynamic, changing information (e.g., user input or UI state).

Usage:
In Function Components, use the useState Hook:import { useState } from 'react';
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}


In Class Components, use this.state:class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increment
        </button>
      </div>
    );
  }
}


