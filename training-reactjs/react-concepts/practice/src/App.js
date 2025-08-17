import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Tasks from './pages/Tasks';
import TaskDetailPage from './pages/TaskDetailPage';
import CreateTask from './pages/CreateTask';

function App() {
  return (
    <Router>
      <div style={{ padding: '20px' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Tasks />} />
          <Route path="/task/:id" element={<TaskDetailPage />} />
          <Route path="/create" element={<CreateTask />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;