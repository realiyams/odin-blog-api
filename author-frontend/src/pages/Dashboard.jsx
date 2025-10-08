import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

export default function Dashboard() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await api.get("/posts/my-posts");
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeletePost = async (id) => {
    if (window.confirm("Yakin hapus post ini?")) {
      await api.delete(`/posts/${id}`);
      fetchPosts();
    }
  };

  const handleTogglePublish = async (id) => {
    try {
      await api.patch(`/posts/${id}/toggle-publish`);
      fetchPosts();
    } catch (err) {
      alert(err.response?.data?.error || "Gagal toggle publish");
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Yakin hapus komentar ini?")) return;
    try {
      await api.delete(`/comments/${commentId}`);
      fetchPosts();
    } catch (err) {
      alert(err.response?.data?.error || "Gagal menghapus komentar");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div
      style={{
        backgroundColor: "#f5f6fa",
        minHeight: "100vh",
        padding: "40px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: "white",
          borderRadius: "10px",
          padding: "30px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
          }}
        >
          <h2 style={{ color: "#273c75", margin: 0 }}>Dashboard Author</h2>
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: "#e84118",
              color: "white",
              border: "none",
              padding: "10px 16px",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Logout
          </button>
        </div>

        <Link
          to="/create"
          style={{
            display: "inline-block",
            backgroundColor: "#273c75",
            color: "white",
            padding: "10px 16px",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "bold",
            marginBottom: "20px",
          }}
        >
          + Buat Post Baru
        </Link>

        <div style={{ marginTop: "20px" }}>
          {posts.length === 0 ? (
            <p style={{ textAlign: "center", color: "#718093" }}>
              Belum ada post.
            </p>
          ) : (
            <ul style={{ listStyle: "none", padding: 0 }}>
              {posts.map((p) => (
                <li
                  key={p.id}
                  style={{
                    border: "1px solid #dcdde1",
                    borderRadius: "10px",
                    padding: "20px",
                    marginBottom: "20px",
                    background: "#fff",
                  }}
                >
                  <h3 style={{ marginBottom: "10px", color: "#2f3640" }}>
                    {p.title}
                  </h3>
                  <p style={{ marginBottom: "10px", color: "#353b48" }}>
                    Status:{" "}
                    <b
                      style={{
                        color: p.published ? "#44bd32" : "#e84118",
                      }}
                    >
                      {p.published ? "✅ Published" : "❌ Draft"}
                    </b>
                  </p>

                  <div style={{ marginBottom: "10px" }}>
                    <button
                      onClick={() => navigate(`/edit/${p.id}`)}
                      style={buttonStyle("#40739e")}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeletePost(p.id)}
                      style={buttonStyle("#e84118")}
                    >
                      Hapus
                    </button>
                    <button
                      onClick={() => handleTogglePublish(p.id)}
                      style={buttonStyle("#44bd32")}
                    >
                      {p.published ? "Unpublish" : "Publish"}
                    </button>
                  </div>

                  {/* Komentar */}
                  <div
                    style={{
                      backgroundColor: "#f1f2f6",
                      padding: "10px 15px",
                      borderRadius: "8px",
                      marginTop: "10px",
                    }}
                  >
                    <h4 style={{ color: "#273c75", marginBottom: "10px" }}>
                      Komentar:
                    </h4>
                    {p.comments.length === 0 ? (
                      <p
                        style={{
                          fontStyle: "italic",
                          color: "#718093",
                          margin: 0,
                        }}
                      >
                        Tidak ada komentar.
                      </p>
                    ) : (
                      <ul style={{ listStyle: "none", padding: 0 }}>
                        {p.comments.map((c) => (
                          <li
                            key={c.id}
                            style={{
                              background: "#fff",
                              border: "1px solid #dcdde1",
                              borderRadius: "8px",
                              padding: "10px",
                              marginBottom: "10px",
                            }}
                          >
                            <p style={{ marginBottom: "5px" }}>{c.content}</p>
                            <small style={{ color: "#718093" }}>
                              oleh {c.username || c.email || `User #${c.userId}`}
                            </small>
                            <br />
                            <button
                              onClick={() => handleDeleteComment(c.id)}
                              style={{
                                background: "transparent",
                                border: "none",
                                color: "#e84118",
                                cursor: "pointer",
                                fontSize: "13px",
                                marginTop: "5px",
                              }}
                            >
                              🗑️ Hapus Komentar
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

// Reusable button style
function buttonStyle(color) {
  return {
    backgroundColor: color,
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    marginRight: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "opacity 0.2s",
  };
}
