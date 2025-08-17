import { useParams } from 'react-router-dom';
import TaskDetail from '../components/TaskDetail';

function  TaskDetailPage() {
  const { id } = useParams();
  const tasks = [
    {
      id: 1,
      name: 'Học React',
      time: '2025-07-16T10:00',
      description: 'Học các khái niệm cơ bản của React',
    },
    {
      id: 2,
      name: 'Làm bài tập',
      time: '2025-07-16T14:00',
      description: 'Hoàn thành bài tập về SPA',
    },
  ];
  const task = tasks.find((task) => task.id === parseInt(id ?? ''));

  return (
    <div>
      <h1>Chi tiết công việc</h1>
      <TaskDetail task={task} />
    </div>
  );
}

export default TaskDetailPage;