function TaskDetail({ task }) {
  if (!task) {
    return <p>Không tìm thấy công việc!</p>;
  }

  return (
    <div>
      <h2>{task.name}</h2>
      <p><strong>Thời gian:</strong> {task.time}</p>
      <p><strong>Mô tả:</strong> {task.description}</p>
    </div>
  );
}

export default TaskDetail;