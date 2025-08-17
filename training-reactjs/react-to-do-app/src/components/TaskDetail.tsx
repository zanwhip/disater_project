import { useNavigate } from "react-router-dom";
import clsx from "clsx";
import type { Task } from "../types/task";
import { FaEdit, FaTrash } from "react-icons/fa";

type TaskDetailProps = Task & {
  onDelete?: (taskId: number) => void;
};

const TaskDetail = ({
  id,
  title,
  description,
  createdAt,
  status,
  priority,
  image,
  additionalNotes,
  deadline,
  deadlineForSubmission,
  onDelete,
}: TaskDetailProps) => {
  const navigate = useNavigate();

  const handleDelete = () => {
    const confirmed = window.confirm(CONFIRM_MESSAGES.DELETE_TASK);
    if (confirmed && onDelete) {
      onDelete(id);
    }
  };

  const handleEdit = () => {
    navigate(`/tasks/${id}/edit`);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 space-y-6 text-gray-700">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-shrink-0">
          {image ? (
            <img
              src={image}
              alt={title}
              className="w-[210px] h-[210px] object-cover rounded-lg"
            />
          ) : (
            <div className="w-[210px] h-[210px] bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
              No Image
            </div>
          )}
        </div>
        <div className="flex-1 space-y-2">
          <h2 className="text-2xl font-semibold">{title}</h2>
          <div className="flex flex-col align-end justify-end gap-x-6 gap-y-2 text-sm text-gray-600">
            <p>
              <strong>Priority:</strong>{" "}
              <span className="text-red-500">{priority}</span>
            </p>
            <p>
              <strong>Status:</strong>{" "}
              <span
                className={clsx(
                  status === "Completed" && "text-green-500",
                  status === "In Progress" && "text-blue-500",
                  status === "Not Started" && "text-red-500"
                )}
              >
                {status}
              </span>
            </p>
            <p>
              <strong>Created:</strong> {createdAt}
            </p>
            <p>
              <strong>Deadline:</strong> {deadline || "N/A"}
            </p>
            <p>
              <strong>Deadline for Submission:</strong>{" "}
              {deadlineForSubmission || "N/A"}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <strong>Description:</strong>
        <p className="text-gray-600 whitespace-pre-line">{description}</p>
      </div>

      {additionalNotes?.length > 0 && (
        <div className="space-y-2 text-sm">
          <strong>Additional Notes:</strong>
          <ul className="list-disc list-inside text-gray-600">
            {additionalNotes.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex justify-end gap-4">
        <div
          onClick={handleEdit}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg shadow"
        >
          <FaEdit />
        </div>
        <div
          onClick={handleDelete}
          className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg shadow"
        >
          <FaTrash />
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;
