import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import TaskCard from "../components/TaskCard";
import TaskDetail from "../components/TaskDetail";
import { useTasks } from "../hooks/useTasks";
import type { Task } from "../types/task";
import { CONFIRM_MESSAGES } from "../constant/messages";

const MyTaskPage = () => {
  const { tasks, deleteTask } = useTasks();
  const [selectedTask, setSelectedTask] = useState<Task | null>(tasks[0] || null);

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const handleDeleteTask = (taskId: number) => {
    const confirmed = window.confirm(CONFIRM_MESSAGES.DELETE_TASK);
    if (confirmed) {
      deleteTask(taskId);
      if (selectedTask?.id === taskId) {
        setSelectedTask(tasks.filter(task => task.id !== taskId)[0] || null);
      }
    }
  };

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <header className="flex justify-between items-center top-0 z-10 bg-gray-100 pb-2">
        <h1 className="text-xl md:text-2xl font-semibold text-gray-700">My Tasks</h1>
        <span className="text-sm text-gray-400">{today}</span>
      </header>

      {/* Search */}
      <div className="relative max-w-md">
        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search your task here..."
          className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 shadow-sm outline-none text-sm"
        />
      </div>

      {/* Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Task List */}
        <div className="bg-white rounded-lg shadow p-4 space-y-4">
          <h2 className="text-lg font-semibold text-gray-700">Tasks</h2>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              {...task}
              image={task.image ?? ""}
              isSelected={selectedTask?.id === task.id}
              onClick={() => setSelectedTask(task)}
              onDelete={() => handleDeleteTask(task.id)}
            />
          ))}
        </div>

        {/* Task Detail */}
        {selectedTask ? (
          <TaskDetail
            {...selectedTask}
            onDelete={handleDeleteTask}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            No Task Selected
          </div>
        )}
      </div>
    </div>
  );
};

export default MyTaskPage;
