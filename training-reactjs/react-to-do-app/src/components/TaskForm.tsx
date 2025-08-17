import { useState } from "react";
import type { Task } from "../types/task";

type Props = {
  onSubmit: (task: Task) => void;
  initialValue?: Task;
};

const emptyTask: Task = {
  id: 0,
  title: "",
  description: "",
  createdAt: new Date().toISOString(),
  priority: "Low",
  status: "Not Started",
  deadline: "",
  deadlineForSubmission: "",
  additionalNotes: [],
  image: "",
};

export const TaskForm = ({ onSubmit, initialValue }: Props) => {
  const [task, setTask] = useState<Task>(initialValue || emptyTask);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTask(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(task);
    setTask(emptyTask);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-2">
      <input
        className="border px-2 py-1 w-full"
        placeholder="Title"
        name="title"
        value={task.title}
        onChange={handleChange}
      />
      <textarea
        className="border px-2 py-1 w-full"
        placeholder="Description"
        name="description"
        value={task.description}
        onChange={handleChange}
      />
      <button className="bg-blue-500 text-white px-4 py-1 rounded">Submit</button>
    </form>
  );
};
