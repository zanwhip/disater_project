import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import MyTask from "./pages/MyTaskPage";
import TaskDetailPage from "./pages/TaskDetailPage";
import CoWorkersPage from "./pages/CoWorkersPage";
import AddTask from "./pages/AddTask";
import EditTask from "./pages/EditTask";

function App() {
  return (
    <Router>
      <div className="flex flex-col h-screen">
        <Navbar />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto bg-gray-100 p-4 md:p-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/my-task" element={<MyTask />} />
              <Route path="/tasks/:id" element={<TaskDetailPage />} />
              <Route path="/colleagues" element={<CoWorkersPage />} />
              <Route path="/tasks/new" element={<AddTask />} />
              <Route path="/tasks/:taskId/edit" element={<EditTask />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;