import { useState } from "react";
import { useTasks } from "../hooks/useTasks";
import { useNavigate } from "react-router-dom";
import type { Task } from "../types/task";

const AddTask = () => {
  const [formData, setFormData] = useState<Omit<Task, "id">>({
    title: "",
    description: "",
    createdAt: new Date().toISOString().split("T")[0],
    priority: "Medium",
    status: "Not Started",
    image: "",
    additionalNotes: [""],
    deadline: "",
    deadlineForSubmission: "",
  });

  const { addTask } = useTasks();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanNotes = formData.additionalNotes.filter((note) => note.trim() !== "");
    addTask({ ...formData, additionalNotes: cleanNotes } as Task);
    navigate("/");
  };

  const handleNoteChange = (index: number, value: string) => {
    const newNotes = [...formData.additionalNotes];
    newNotes[index] = value;
    setFormData({ ...formData, additionalNotes: newNotes });
  };

  const addNoteField = () => {
    setFormData({ ...formData, additionalNotes: [...formData.additionalNotes, ""] });
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white shadow-xl rounded-2xl p-8 border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">📝 Add New Task</h2>
      <form onSubmit={handleSubmit} className="space-y-6">

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="border border-gray-300 p-2 w-full rounded focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            rows={4}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="border border-gray-300 p-2 w-full rounded focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
            <select
              value={formData.priority}
              onChange={(e) =>
                setFormData({ ...formData, priority: e.target.value as Task["priority"] })
              }
              className="border border-gray-300 p-2 w-full rounded"
            >
              <option>Extreme</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value as Task["status"] })
              }
              className="border border-gray-300 p-2 w-full rounded"
            >
              <option>Not Started</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Deadline</label>
            <input
              type="date"
              value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              className="border border-gray-300 p-2 w-full rounded"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Deadline for Submission
            </label>
            <input
              type="date"
              value={formData.deadlineForSubmission}
              onChange={(e) =>
                setFormData({ ...formData, deadlineForSubmission: e.target.value })
              }
              className="border border-gray-300 p-2 w-full rounded"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
          <input
            type="text"
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            className="border border-gray-300 p-2 w-full rounded"
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
          {formData.additionalNotes.map((note, index) => (
            <input
              key={index}
              type="text"
              value={note}
              onChange={(e) => handleNoteChange(index, e.target.value)}
              className="border border-gray-300 p-2 w-full rounded mb-2"
              placeholder={`Note ${index + 1}`}
            />
          ))}
          <button
            type="button"
            onClick={addNoteField}
            className="text-blue-600 hover:underline text-sm mt-1"
          >
            + Add another note
          </button>
        </div>

        <div className="text-right">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Add Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTask;
