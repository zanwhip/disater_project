import { useNavigate } from "react-router-dom";
import { FaPlus, FaTasks } from "react-icons/fa";
import { AiOutlineFileDone } from "react-icons/ai";
import TaskCard from "../components/TaskCard";
import CompletedTaskCard from "../components/CompletedTaskCard";
import TaskStatusChart from "../components/TaskStatusChart";
import { useTasks } from "../hooks/useTasks";
import { CONFIRM_MESSAGES } from "../constant/messages";

const Dashboard = () => {
  const navigate = useNavigate();
  const { tasks, deleteTask } = useTasks();

  const handleAddTask = () => {
    navigate("/tasks/new");
  };

  const handleDelete = (id: number) => {
    const confirmed = window.confirm(CONFIRM_MESSAGES.DELETE_TASK);
    if (confirmed) {
      deleteTask(id);
    }
  };

  const completedTasks = tasks.filter((task) => task.status === "Completed");

  const taskStats = {
    completed: tasks.filter((t) => t.status === "Completed").length,
    inProgress: tasks.filter((t) => t.status === "In Progress").length,
    notStarted: tasks.filter((t) => t.status === "Not Started").length,
    total: tasks.length,
  };

  const today = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
  });

  return (
    <div className="p min-h-screen rounded-lg">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6 p-6 border border-gray-300 shadow-lg rounded-lg">
        {/* LEFT - To-do list */}
        <div className="space-y-4 rounded-3xl p-4 shadow">
          <div className="flex justify-between items-center">
            <div className="flex flex-col items-start gap-1">
              <div className="flex items-center gap-2">
                <FaTasks className="text-blue-500" />
                <h2 className="text-xl font-semibold text-red-400">To-Do</h2>
              </div>
              <div className="flex items-center gap-1 text-sm text-gray-400">
                <span>{today}</span>
                <span className="mx-2 w-2 h-2 bg-gray-300 rounded-full inline-block" />
                <span>Today</span>
              </div>
            </div>

            <div
              onClick={handleAddTask}
              className="bg-gray-300 h-10 w-30 rounded-xl justify-center items-center flex items-center gap-1 text-red-500 font-semibold hover:underline"
            >
              <FaPlus />
              <span className="text-gray-400 font-normal">Add task</span>
            </div>
          </div>

          {tasks.slice(0, 3).map((task) => (
            <TaskCard
              key={task.id}
              id={task.id}
              title={task.title}
              description={task.description}
              status={task.status}
              priority={task.priority}
              createdAt={task.createdAt}
              image={task.image ?? ""}
              onDelete={() => handleDelete(task.id)}
            />
          ))}
        </div>

        {/* RIGHT - Chart & Completed Task */}
        <div className="space-y-6">
          {/* Chart Section */}
          <div className="space-y-3 rounded-3xl bg-gray-50 p-4 shadow">
            <div className="flex items-center gap-2 text-red-400 font-normal">
              <FaTasks />
              <span>Task Status</span>
            </div>
            <div className="flex justify-between items-center px-4">
              <TaskStatusChart
                count={taskStats.completed}
                total={taskStats.total}
                color="#10B981"
                label="Completed"
              />
              <TaskStatusChart
                count={taskStats.inProgress}
                total={taskStats.total}
                color="#3B82F6"
                label="In Progress"
              />
              <TaskStatusChart
                count={taskStats.notStarted}
                total={taskStats.total}
                color="#EF4444"
                label="Not Started"
              />
            </div>
          </div>

          {/* Completed Task Section */}
          <div className="space-y-3 rounded-3xl bg-gray-50 p-4 shadow">
            <div className="flex items-center gap-2">
              <AiOutlineFileDone className="text-gray-600" size={20} />
              <h2 className="flex items-center gap-2 text-red-400 font-normal">
                Completed Task
              </h2>
            </div>
            {completedTasks.map((task) => (
              <CompletedTaskCard
                key={task.id}
                title={task.title}
                desc={task.description}
                completedAgo={task.createdAt}
                image={task.image ?? ""}
                onDelete={() => handleDelete(task.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;