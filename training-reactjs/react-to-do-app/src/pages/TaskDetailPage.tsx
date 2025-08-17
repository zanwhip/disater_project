import { useParams } from "react-router-dom";
import TaskDetail from "../components/TaskDetail";
import { useTasks } from "../hooks/useTasks";
import { CONFIRM_MESSAGES } from "../constant/messages";

const TaskDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { getTaskById, deleteTask } = useTasks();

  const task = getTaskById(Number(id));

  if (!task) {
    return <div className="text-red-500 p-4">Task not found</div>;
  }

  const handleDelete = () => {
    const confirmed = window.confirm(CONFIRM_MESSAGES.DELETE_TASK);
    if (confirmed) {
      deleteTask(task.id);
    }
  };

  return <TaskDetail {...task} onDelete={handleDelete} />;
};

export default TaskDetailPage;  