import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await api.get("/posts"); // hanya published posts
        setPosts(res.data);
      } catch (err) {
        console.error("Gagal fetch posts:", err);
      }
    };
    fetchPosts();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h2 style={styles.title}>Daftar Post</h2>
        <button onClick={handleLogout} style={styles.logoutButton}>
          Logout
        </button>
      </header>

      {posts.length === 0 ? (
        <p style={styles.emptyText}>Belum ada post yang tersedia.</p>
      ) : (
        <ul style={styles.postList}>
          {posts.map((post) => (
            <li key={post.id} style={styles.postItem}>
              <Link to={`/posts/${post.id}`} style={styles.postLink}>
                <h3 style={styles.postTitle}>{post.title}</h3>
              </Link>
              <p style={styles.postContent}>
                {post.content.substring(0, 100)}...
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#f9fafb",
    minHeight: "100vh",
    padding: "40px 20px",
    fontFamily: "'Inter', sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },
  title: {
    fontSize: "28px",
    color: "#1e3a8a",
    fontWeight: "bold",
  },
  logoutButton: {
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px",
    transition: "background-color 0.3s ease",
  },
  postList: {
    listStyle: "none",
    padding: 0,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
  },
  postItem: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  postLink: {
    textDecoration: "none",
  },
  postTitle: {
    color: "#1d4ed8",
    marginBottom: "10px",
    fontSize: "20px",
  },
  postContent: {
    color: "#475569",
    fontSize: "15px",
    lineHeight: "1.5",
  },
  emptyText: {
    textAlign: "center",
    color: "#64748b",
    fontStyle: "italic",
  },
};
