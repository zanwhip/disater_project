import axios from "axios";
import { Todo } from "../types/types";

const API_URL_TODO = process.env.REACT_APP_API_URL;

export const fetchTodos = async (): Promise<Todo[]> => {
  const response = await axios.get(`${API_URL_TODO}/todos`);
  return response.data;
};

export const createTodo = async (newTodo: Omit<Todo, "id">): Promise<Todo> => {
  const response = await axios.post(`${API_URL_TODO}/todos`, newTodo);
  return response.data;
};

export const updateTodo = async (todo: Todo): Promise<Todo> => {
  const response = await axios.put(`${API_URL_TODO}/todos/${todo.id}`, todo);
  return response.data;
};

export const deleteTodo = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL_TODO}/todos/${id}`);
};
