    import { useNavigate } from "react-router-dom";
    import clsx from "clsx";
    import { FaEdit, FaTrash } from "react-icons/fa";

    type TaskCardProps = {
      id: number;
      title: string;
      description: string;
      createdAt: string;
      status: "Not Started" | "In Progress" | "Completed";
      priority: "Extreme" | "High" | "Medium" | "Low";
      image: string;
      isSelected?: boolean;
      onClick?: () => void;
      onDelete?: () => void;
    };
const TaskCard = ({
  id,
  title,
  description,
  createdAt,
  status,
  priority,
  image,
  isSelected = false,
  onClick,
  onDelete,
}: TaskCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(`/tasks/${id}`);
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/tasks/${id}/edit`);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDelete) {
      onDelete();
    }
  };

  const statusTextColor =
    status === "Not Started"
      ? "text-red-500"
      : status === "In Progress"
      ? "text-blue-500"
      : "text-green-500";

  const priorityColor =
    priority === "Extreme"
      ? "bg-red-500"
      : priority === "High"
      ? "bg-orange-400"
      : priority === "Medium"
      ? "bg-yellow-400"
      : "bg-green-400";

  return (
    <div
      className={clsx(
        "rounded-xl shadow p-4 border hover:shadow-lg transition-shadow duration-200 space-y-3 cursor-pointer bg-white",
        isSelected ? "border-blue-500 bg-blue-50" : "border-gray-200"
      )}
      onClick={handleClick}
    >
      {/* Content */}
      <div className="flex gap-4 flex-col sm:flex-row">
        {/* Text */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className={clsx("w-3 h-3 rounded-full", priorityColor)}></span>
            <h3 className="font-semibold text-lg">{title}</h3>
          </div>
          <p className="text-sm text-gray-600 line-clamp-3">{description}</p>
        </div>

        {/* Image */}
        <div className="flex-shrink-0">
          <img
            src={image}
            alt="task"
            className="w-full sm:w-[88px] h-[88px] object-cover rounded-lg"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="text-xs text-gray-500 mt-2 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <div className="flex gap-4 flex-wrap">
          <span>
            Priority: <span className="font-medium text-blue-600">{priority}</span>
          </span>
          <span>
            Status:{" "}
            <span className={clsx("font-medium", statusTextColor)}>{status}</span>
          </span>
          <span>Created: {createdAt}</span>
        </div>

        <div className="flex gap-2">
          <div
            onClick={handleEdit}
            className="bg-blue-500 hover:bg-blue-600 text-white w-8 h-8 p-2 rounded flex justify-center items-center"
            title="Edit Task"
          >
            <FaEdit size={14} />
          </div>
          {onDelete && (
            <div
              onClick={handleDelete}
              className="bg-red-500 hover:bg-red-600 text-white w-8 h-8 p-2 rounded flex justify-center items-center"
              title="Delete Task"
            >
              <FaTrash size={14} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;