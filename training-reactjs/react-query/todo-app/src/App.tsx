import React, { Suspense } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { queryClient } from "./queryClient";
import { NotificationProvider } from "./contexts/NotificationContext";
import TodoPage from "./pages/TodoPage";
import UsersPage from "./pages/UsersPage";
import SingleUserPage from "./pages/SingleUserPage";
import PostsCommentsPage from "./pages/PostsCommentsPage";
import LoadingSpinner from "./components/LoadingSpinner";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <NotificationProvider>
        <Router>
          <nav className="flex gap-x-10 p-4 bg-gray-100 flex gap-4 shadow">
            <Link to="/todos" className="text-blue-600 hover:underline">
              Todos
            </Link>
            <Link to="/users" className="text-blue-600 hover:underline">
              Users
            </Link>
            <Link
              to="/posts-comments"
              className="text-blue-600 hover:underline"
            >
              Posts & Comments
            </Link>
          </nav>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/todos" element={<TodoPage />} />
              <Route path="/users" element={<UsersPage />} />
              <Route path="/users/:id" element={<SingleUserPage />} />
              <Route path="/posts-comments" element={<PostsCommentsPage />} />
            </Routes>
          </Suspense>
        </Router>
      </NotificationProvider>
    </QueryClientProvider>
  );
}

export default App;
