Comprehensive Guide to TanStack Query and useMutation
1. Overview of TanStack Query
TanStack Query (formerly React Query) is a powerful library for managing server-side data in React applications. It simplifies tasks such as fetching, caching, synchronizing, and updating data without relying on complex global state management.
Key Features of TanStack Query

Automatic Caching: Stores data to minimize unnecessary API calls.
Asynchronous State Management: Provides states like isLoading, isError, and isSuccess for seamless UI updates.
Automatic Data Refetching: Supports refetching data on events like window focus or at scheduled intervals.
Optimistic Updates: Updates the UI before receiving a server response.
Robust Mutation Support: Uses useMutation for operations that modify data (POST, PUT, DELETE, etc.).

TanStack Query is widely adopted due to its simple syntax, high performance, and seamless integration with React.

2. The useMutation Hook
2.1. What is useMutation?
useMutation is a hook provided by TanStack Query for handling data modification operations (mutations), such as POST, PUT, PATCH, or DELETE requests to a server. Unlike useQuery, which automatically fetches data when a component renders, useMutation requires manual invocation via the mutate or mutateAsync functions.
2.2. Basic Syntax
import { useMutation } from '@tanstack/react-query';

const { mutate, mutateAsync, isPending, isError, isSuccess, error, data, reset } = useMutation({
  mutationFn: async (variables) => {
    const response = await fetch('/api', {
      method: 'POST',
      body: JSON.stringify(variables),
    });
    return response.json();
  },
  onMutate: (variables) => {
    // Preparations before mutation (e.g., optimistic updates)
  },
  onSuccess: (data, variables, context) => {
    // Handle successful mutation
  },
  onError: (error, variables, context) => {
    // Handle failed mutation
  },
  onSettled: (data, error, variables, context) => {
    // Handle completion of mutation (success or failure)
  },
});

2.3. Return Values of useMutation

mutate: Function to trigger the mutation, accepting variables passed to mutationFn.
mutateAsync: Asynchronous version of mutate, returning a Promise.
isPending: Boolean indicating if the mutation is in progress.
isError: Boolean indicating if the mutation failed.
isSuccess: Boolean indicating if the mutation succeeded.
data: Data returned from mutationFn on success.
error: Error object if the mutation fails.
reset: Function to reset the mutation state (clears data, error, etc.).
failureCount: Number of failed retry attempts (if retry is enabled).
failureReason: Reason for the most recent retry failure.
submittedAt: Timestamp when the mutation was initiated.
variables: Variables passed to mutate.


3. Callbacks of useMutation
3.1. onMutate

When it runs: Before mutationFn is executed.
Parameters: variables (data passed to mutate).
Return Value: The return value is passed to other callbacks (onSuccess, onError, onSettled) as context.
Use Cases:
Perform optimistic updates to the UI/cache before the server responds.
Save previous state for rollback in case of errors.
Cancel ongoing queries to prevent conflicts.



Example:
onMutate: async (newTodo) => {
  await queryClient.cancelQueries({ queryKey: ['todos'] });
  const previousTodos = queryClient.getQueryData(['todos']);
  queryClient.setQueryData(['todos'], (old) => [...old, newTodo]);
  return { previousTodos };
}

3.2. onSuccess

When it runs: When mutationFn completes successfully.
Parameters:
data: Result from mutationFn.
variables: Data passed to mutate.
context: Value returned from onMutate.


Use Cases:
Update cache with new data.
Invalidate related queries using invalidateQueries.
Show success notifications.



Example:
onSuccess: (data, variables, context) => {
  queryClient.invalidateQueries({ queryKey: ['todos'] });
  console.log('Todo created:', data);
}

3.3. onError

When it runs: When mutationFn fails (throws an error or API returns an error).
Parameters:
error: Error object.
variables: Data passed to mutate.
context: Value returned from onMutate.


Use Cases:
Rollback cache state (e.g., undo optimistic updates).
Display error notifications.
Log errors for debugging.



Example:
onError: (error, variables, context) => {
  queryClient.setQueryData(['todos'], context.previousTodos);
  console.error('Error:', error);
}

3.4. onSettled

When it runs: When the mutation completes (success or failure).
Parameters:
data: Result from mutationFn (or undefined if failed).
error: Error object (or null if successful).
variables: Data passed to mutate.
context: Value returned from onMutate.


Use Cases:
Refresh data to sync with the server.
Perform cleanup tasks after mutation.
Display notifications regardless of outcome.



Example:
onSettled: (data, error, variables, context) => {
  queryClient.invalidateQueries({ queryKey: ['todos'] });
  if (error) {
    console.error('Mutation failed:', error);
  } else {
    console.log('Mutation completed:', data);
  }
}


4. Example Usage of useMutation
Here’s a complete example of adding a new todo to a server, utilizing all callbacks:
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react';

const createTodo = async (newTodo) => {
  const response = await axios.post('/todos', newTodo);
  return response.data;
};

function TodoForm() {
  const queryClient = useQueryClient();
  const [title, setTitle] = React.useState('');

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: createTodo,
    onMutate: async (newTodo) => {
      await queryClient.cancelQueries({ queryKey: ['todos'] });
      const previousTodos = queryClient.getQueryData(['todos']);
      queryClient.setQueryData(['todos'], (old) => [...old, newTodo]);
      return { previousTodos };
    },
    onSuccess: (data) => {
      console.log('Todo created:', data);
    },
    onError: (error, variables, context) => {
      queryClient.setQueryData(['todos'], context.previousTodos);
      console.error('Error:', error);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutate({ id: Date.now(), title });
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter todo title"
      />
      <button type="submit" disabled={isPending}>
        {isPending ? 'Adding...' : 'Add Todo'}
      </button>
      {isError && <div>Error: {error.message}</div>}
    </form>
  );
}

Explanation of the Example

mutationFn: Sends a POST request to create a new todo.
onMutate: Performs an optimistic update by adding the todo to the cache before the server responds.
onSuccess: Logs the successful creation of the todo.
onError: Reverts the cache to its previous state if the mutation fails.
onSettled: Refreshes the todo list to ensure synchronization with the server.
UI: Uses isPending and isError to display loading or error states.


5. Advanced Features of useMutation
5.1. Optimistic Updates
Optimistic updates allow updating the UI/cache before the server responds, enhancing user experience.
Example:
const { mutate } = useMutation({
  mutationFn: createTodo,
  onMutate: async (newTodo) => {
    await queryClient.cancelQueries({ queryKey: ['todos'] });
    const previousTodos = queryClient.getQueryData(['todos']);
    queryClient.setQueryData(['todos'], (old) => [...old, newTodo]);
    return { previousTodos };
  },
  onError: (error, variables, context) => {
    queryClient.setQueryData(['todos'], context.previousTodos);
  },
  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: ['todos'] });
  },
});

5.2. Retry and Retry Delay
useMutation supports retrying failed mutations:
const { mutate } = useMutation({
  mutationFn: createTodo,
  retry: 3, // Retry up to 3 times
  retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30000), // Exponential backoff
});

5.3. Using mutateAsync
mutateAsync returns a Promise, ideal for manual handling of results or errors:
const { mutateAsync } = useMutation({ mutationFn: createTodo });

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const result = await mutateAsync({ id: Date.now(), title });
    console.log('Success:', result);
  } catch (error) {
    console.error('Error:', error);
  }
};

5.4. Error Handling with useErrorBoundary
Throw errors to React’s error boundary:
const { mutate } = useMutation({
  mutationFn: createTodo,
  useErrorBoundary: true, // Throw errors to error boundary
});

5.5. Integration with QueryClient
Use QueryClient to manage cache:
const queryClient = useQueryClient();
const { mutate } = useMutation({
  mutationFn: editTodo,
  onSuccess: (data, variables) => {
    queryClient.setQueryData(['todo', { id: variables.id }], data);
  },
});


7. Benefits of useMutation

Easy State Management: States like isPending, isError, and isSuccess simplify UI updates.
Optimistic Updates: Enhance user experience by updating the UI before server responses.
Cache Integration: Seamlessly refresh or update cache with QueryClient.
Flexible Error Handling: Supports retries, error boundaries, and custom callbacks.
Concise Syntax: Reduces boilerplate compared to manual state management.


8. Best Practices for useMutation

Event Handling in React 16 and Earlier: Wrap mutate in an event handler to avoid event pooling issues:// Incorrect
<form onSubmit={mutation.mutate}>...</form>
// Correct
const onSubmit = (e) => {
  e.preventDefault();
  mutation.mutate(new FormData(e.target));
};
<form onSubmit={onSubmit}>...</form>


No Data Caching: useMutation does not cache data; use invalidateQueries or setQueryData to update the cache.
Avoid Overusing mutateAsync: Use it only when manual Promise handling is needed.
Careful with Optimistic Updates: Ensure cache rollback in onError to prevent inconsistent data.

