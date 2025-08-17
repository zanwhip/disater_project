import { useQuery, useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { fetchTodos, createTodo, updateTodo, deleteTodo } from '../api/todos';
import { Todo } from '../types/types';


export const useTodos = () => {
  return useSuspenseQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });
};

export const useCreateTodo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTodo,
    onMutate: async (newTodo: Omit<Todo, 'id'>) => {
      await queryClient.cancelQueries({ queryKey: ['todos'] });
      // Get previousTodos from cache.Update UI now by adding new todo with temporary ID (Date.now()).)
      const previousTodos = queryClient.getQueryData<Todo[]>(['todos']) || [];
      queryClient.setQueryData(['todos'], [...previousTodos, { id: Date.now(), ...newTodo }]);
      return { previousTodos };
    },
    onError: (error, _, context) => {
      //If error → restore old list (previousTodos).
      queryClient.setQueryData(['todos'], context?.previousTodos);
    },
    onSettled: () => {
      //Always invalidateQueries → fetch again from API to get real ID and correct data.
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
};

export const useUpdateTodo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateTodo,
    onMutate: async (updatedTodo: Todo) => {
      await queryClient.cancelQueries({ queryKey: ['todos'] });
      const previousTodos = queryClient.getQueryData<Todo[]>(['todos']) || [];
      queryClient.setQueryData(['todos'], previousTodos.map((todo) =>
        todo.id === updatedTodo.id ? updatedTodo : todo
      ));
      return { previousTodos };
    },
    onError: (error, _, context) => {
      queryClient.setQueryData(['todos'], context?.previousTodos);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
};

export const useDeleteTodo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTodo,
    onMutate: async (id: number) => {
      await queryClient.cancelQueries({ queryKey: ['todos'] });
      const previousTodos = queryClient.getQueryData<Todo[]>(['todos']) || [];
      queryClient.setQueryData(['todos'], previousTodos.filter((todo) => todo.id !== id));
      return { previousTodos };
    },
    onError: (error, _, context) => {
      queryClient.setQueryData(['todos'], context?.previousTodos);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
};