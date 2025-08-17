import { Link } from 'react-router-dom';

function TaskItem({ task, deleteTask }) {
  return (
    <li>
      <h3>{task.name}</h3>
      <p>Thời gian: {task.time}</p>
      <p>{task.description}</p>
      <Link to={`/task/${task.id}`}>Xem chi tiết</Link>
      <button onClick={() => deleteTask(task.id)} style={{ marginLeft: '10px', background: 'red' }}>
        Xóa
      </button>
    </li>
  );
}

export default TaskItem;