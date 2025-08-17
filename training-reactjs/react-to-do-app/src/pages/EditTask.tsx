import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useTasks } from "../hooks/useTasks";
import { FaTrash } from "react-icons/fa";

const EditTask = () => {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const { getTaskById, updateTask } = useTasks();

  const task = getTaskById(Number(taskId));
  const [formData, setFormData] = useState(task);

  if (!task || !formData) {
    return (
      <p className="text-center mt-10 text-gray-500 text-lg">Task not found</p>
    );
  }

  const handleChange = (
    field: keyof typeof formData,
    value: string | string[] | undefined
  ) => {
    setFormData((prev) => ({ ...prev!, [field]: value }));
  };

  const handleNoteChange = (index: number, value: string) => {
    const updatedNotes = [...(formData.additionalNotes || [])];
    updatedNotes[index] = value;
    handleChange("additionalNotes", updatedNotes);
  };

  const addNote = () => {
    handleChange("additionalNotes", [...(formData.additionalNotes || []), ""]);
  };

  const removeNote = (index: number) => {
    const updatedNotes = [...formData.additionalNotes];
    updatedNotes.splice(index, 1);
    handleChange("additionalNotes", updatedNotes);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateTask(task.id, formData);
    navigate("/my-task");
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 px-4">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        Edit Task
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-white p-6 rounded-xl shadow-md border"
      >
        {/* Title */}
        <div>
          <label className="block font-medium text-gray-700 mb-1">Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleChange("title", e.target.value)}
            className="input"
            required
          />
        </div>

        {/* Description */}
        <div className="w-full">
          <label className="block font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            rows={4}
            className="input resize-none w-full"
            required
          />
        </div>

        {/* Flex container for horizontal fields */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {/* Priority */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Priority
            </label>
            <select
              value={formData.priority}
              onChange={(e) => handleChange("priority", e.target.value)}
              className="input w-full"
            >
              <option value="Extreme">Extreme</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => handleChange("status", e.target.value)}
              className="input w-full"
            >
              <option value="Not Started">Not Started</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* Deadline */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Deadline
            </label>
            <input
              type="date"
              value={formData.deadline}
              onChange={(e) => handleChange("deadline", e.target.value)}
              className="input w-full"
            />
          </div>

          {/* Deadline for Submission */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Deadline for Submission
            </label>
            <input
              type="date"
              value={formData.deadlineForSubmission}
              onChange={(e) =>
                handleChange("deadlineForSubmission", e.target.value)
              }
              className="input w-full"
            />
          </div>

          {/* Image URL */}
          <div className="col-span-2 md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Image URL
            </label>
            <input
              type="text"
              value={formData.image || ""}
              onChange={(e) => handleChange("image", e.target.value)}
              className="input w-full"
            />
          </div>
        </div>

        {/* Additional Notes */}
        <div>
          <label className="block font-medium text-gray-700 mb-2">
            Additional Notes
          </label>
          <div className="space-y-2">
            {formData.additionalNotes?.map((note, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={note}
                  onChange={(e) => handleNoteChange(index, e.target.value)}
                  className="input flex-1"
                />
                <button
                  type="button"
                  onClick={() => removeNote(index)}
                  className="text-red-500 hover:underline flex items-center gap-1"
                >
                  <FaTrash className="w-4 h-4" />
                  <span className="hidden sm:inline">Remove</span>
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addNote}
              className="text-blue-600 text-sm hover:underline mt-1"
            >
              + Add Note
            </button>
          </div>
        </div>

        <div className="text-right">
          <div
            onClick={handleSubmit}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded font-semibold w-40 inline-block align-center cursor-pointer transition-colors duration-200"
          >
            Save Changes
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditTask;
