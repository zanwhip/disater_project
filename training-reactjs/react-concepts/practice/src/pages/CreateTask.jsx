import TaskForm from '../components/TaskForm';
import { useNavigate } from 'react-router-dom';

function CreateTask() {
  const navigate = useNavigate();

  const addTask = (task) => {
    navigate('/'); 
  };

  return (
    <div>
      <h1>Tạo công việc mới</h1>
      <TaskForm addTask={addTask} />
    </div>
  );
}

export default CreateTask;