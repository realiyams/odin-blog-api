import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import PostDetail from "./pages/PostDetail";
import Register from "./pages/Register";
import Login from "./pages/Login";
// import NotFound from "./pages/NotFound";

function RequireAuth({ children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // Hanya role USER yang boleh
  if (!token || role !== "USER") {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Semua orang bisa akses */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Hanya user login */}
        <Route
          path="/posts/:id"
          element={
            <RequireAuth>
              <PostDetail />
            </RequireAuth>
          }
        />

        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </Router>
  );
}
