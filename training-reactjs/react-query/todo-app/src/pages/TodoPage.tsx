import React, { useState } from 'react';
import { useTodos, useCreateTodo, useUpdateTodo, useDeleteTodo } from '../hooks/useTodos';
import { useNotification } from '../contexts/NotificationContext';
import ErrorBoundary from '../components/ErrorBoundary';
import '../App.css';
import { MESSAGES } from "../constants/messages";

function TodoPage() {
  const { notifySuccess, notifyError } = useNotification();
  const { data: todos = [], isLoading, error } = useTodos();
  const createMutation = useCreateTodo();
  const updateMutation = useUpdateTodo();
  const deleteMutation = useDeleteTodo();
  const [title, setTitle] = useState('');

  const handleCreateTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      createMutation.mutate(
        { title, completed: false },
        {
          onSuccess: () => notifySuccess(MESSAGES.SUCCESS.ADD),
          onError: (error: Error) => notifyError(`${MESSAGES.ERROR.ADD} ${error.message}`),
        }
      );
      setTitle('');
    }
  };

  const handleToggleTodo = (todo: { id: number; title: string; completed: boolean }) => {
    updateMutation.mutate(
      { ...todo, completed: !todo.completed },
      {
        onSuccess: () => notifySuccess(MESSAGES.SUCCESS.UPDATE),
        onError: (error: Error) => notifyError(`${MESSAGES.ERROR.UPDATE} ${error.message}`),
      }
    );
  };

  const handleDeleteTodo = (id: number) => {
    deleteMutation.mutate(id, {
      onSuccess: () => notifySuccess(MESSAGES.SUCCESS.DELETE),
      onError: (error: Error) => notifyError(`${MESSAGES.ERROR.DELETE} ${error.message}`),
    });
  };

  return (
    <div className="app">
      <h1>{MESSAGES.TITLE}</h1>

      <ErrorBoundary fallback={<div>Error occurred while rendering the form!</div>}>
        <form onSubmit={handleCreateTodo}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={MESSAGES.PLACEHOLDER}
            disabled={createMutation.isPending}
          />
          <button type="submit" disabled={createMutation.isPending}>
            {createMutation.isPending ? MESSAGES.LOADING.ADD : MESSAGES.BUTTON_ADD}
          </button>
        </form>
      </ErrorBoundary>

      {isLoading ? (
        <div>{MESSAGES.LOADING.LIST}</div>
      ) : error ? (
        <div className="error">
          {MESSAGES.ERROR.LOAD} {(error as Error).message}
        </div>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggleTodo(todo)}
                disabled={updateMutation.isPending}
              />
              <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
                {todo.title}
              </span>
              <button
                onClick={() => handleDeleteTodo(todo.id)}
                disabled={deleteMutation.isPending}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoPage;