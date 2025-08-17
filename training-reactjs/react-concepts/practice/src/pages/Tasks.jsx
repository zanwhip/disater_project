import { useState } from 'react';
import TaskList from '../components/TaskList';

function Tasks() {
  const [tasks, setTasks] = useState([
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
  ]);

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div>
      <h1>Danh sách công việc</h1>
      <TaskList tasks={tasks} deleteTask={deleteTask} />
    </div>
  );
}

export default Tasks;