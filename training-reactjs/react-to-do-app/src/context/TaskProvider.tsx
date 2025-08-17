import { useState } from "react";
import { TaskContext } from "./TaskContext";
import { tasks as initialTasks } from "../constant/data";
import type { Task } from "../types/task";

const TaskProvider = ({ children }: { children: React.ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const addTask = (task: Omit<Task, "id">) => {
    const newTask: Task = { ...task, id: Date.now() };
    setTasks((prev) => [...prev, newTask]);
  };

  const getTaskById = (id: number) => tasks.find((t) => t.id === id);

  const updateTask = (id: number, updated: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updated } : task))
    );
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <TaskContext.Provider
      value={{ tasks, addTask, getTaskById, updateTask, deleteTask }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export default TaskProvider;
