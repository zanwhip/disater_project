import { createContext } from "react";
import type { Task } from "../types/task";

export type TaskContextType = {
  tasks: Task[];
  addTask: (task: Omit<Task, "id">) => void;
  getTaskById: (id: number) => Task | undefined;
  updateTask: (id: number, updated: Partial<Task>) => void;
  deleteTask: (id: number) => void;
};

export const TaskContext = createContext<TaskContextType | undefined>(undefined);
