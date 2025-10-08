import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingContent, setEditingContent] = useState("");

  const currentUserId = localStorage.getItem("userId");
  const currentUsername = localStorage.getItem("userName");
  const currentEmail = localStorage.getItem("userEmail");

  // Fetch post + comments
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await api.get(`/posts/${id}`);
        setPost(res.data);
        setComments(res.data.comments || []);
      } catch (err) {
        if (err.response?.status === 403) setPost({ forbidden: true });
        else if (err.response?.status === 404) setPost({ notFound: true });
        else console.error(err);
      }
    };
    fetchPost();
  }, [id]);

  // Tambah komentar
  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const res = await api.post(`/comments/posts/${id}`, {
        content: newComment,
        userId: parseInt(currentUserId),
        username: currentUsername,
        email: currentEmail,
      });
      setComments([...comments, res.data]);
      setNewComment("");
    } catch (err) {
      alert(err.response?.data?.error || "Gagal menambah komentar");
    }
  };

  // Edit komentar
  const handleEditComment = async (commentId) => {
    try {
      const res = await api.put(`/comments/${commentId}`, {
        content: editingContent,
      });
      setComments(comments.map((c) => (c.id === commentId ? res.data : c)));
      setEditingCommentId(null);
      setEditingContent("");
    } catch (err) {
      alert(err.response?.data?.error || "Gagal mengedit komentar");
    }
  };

  // Hapus komentar
  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Hapus komentar ini?")) return;
    try {
      await api.delete(`/comments/${commentId}`);
      setComments(comments.filter((c) => c.id !== commentId));
    } catch (err) {
      alert(err.response?.data?.error || "Gagal menghapus komentar");
    }
  };

  if (!post) return <p style={styles.loading}>Loading...</p>;
  if (post.forbidden) return <p style={styles.error}>🚫 Post ini belum dipublish atau kamu tidak punya akses.</p>;
  if (post.notFound) return <p style={styles.error}>❌ Post tidak ditemukan.</p>;

  return (
    <div style={styles.container}>
      <div style={styles.postCard}>
        <h2 style={styles.postTitle}>{post.title}</h2>
        <p style={styles.postContent}>{post.content}</p>
        <p style={styles.postAuthor}>
          <b>Author:</b> {post.author?.name}
        </p>
      </div>

      <div style={styles.commentSection}>
        <h3 style={styles.commentTitle}>Komentar</h3>
        {comments.length === 0 ? (
          <p style={styles.noComment}>Belum ada komentar.</p>
        ) : (
          <ul style={styles.commentList}>
            {comments.map((c) => (
              <li key={c.id} style={styles.commentItem}>
                {editingCommentId === c.id ? (
                  <>
                    <input
                      type="text"
                      value={editingContent}
                      onChange={(e) => setEditingContent(e.target.value)}
                      style={styles.commentInput}
                    />
                    <div style={styles.commentActions}>
                      <button
                        onClick={() => handleEditComment(c.id)}
                        style={styles.saveButton}
                      >
                        Simpan
                      </button>
                      <button
                        onClick={() => setEditingCommentId(null)}
                        style={styles.cancelButton}
                      >
                        Batal
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <p style={styles.commentText}>{c.content}</p>
                    <small style={styles.commentMeta}>
                      oleh <b>{c.username || "Anonymous"}</b> ({c.email || "N/A"})
                    </small>
                    {parseInt(currentUserId) === c.userId && (
                      <div style={styles.commentActions}>
                        <button
                          onClick={() => {
                            setEditingCommentId(c.id);
                            setEditingContent(c.content);
                          }}
                          style={styles.editButton}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteComment(c.id)}
                          style={styles.deleteButton}
                        >
                          Hapus
                        </button>
                      </div>
                    )}
                  </>
                )}
              </li>
            ))}
          </ul>
        )}

        <form onSubmit={handleAddComment} style={styles.commentForm}>
          <input
            type="text"
            placeholder="Tulis komentar..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            style={styles.commentInput}
          />
          <button type="submit" style={styles.submitButton}>
            Kirim
          </button>
        </form>
      </div>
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
  postCard: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "25px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
    marginBottom: "30px",
  },
  postTitle: {
    fontSize: "28px",
    color: "#1e3a8a",
    marginBottom: "15px",
  },
  postContent: {
    color: "#374151",
    fontSize: "16px",
    lineHeight: "1.6",
    marginBottom: "15px",
  },
  postAuthor: {
    color: "#64748b",
    fontSize: "14px",
  },
  commentSection: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "25px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
  },
  commentTitle: {
    fontSize: "22px",
    color: "#1e40af",
    marginBottom: "20px",
  },
  commentList: {
    listStyle: "none",
    padding: 0,
    marginBottom: "20px",
  },
  commentItem: {
    backgroundColor: "#f1f5f9",
    borderRadius: "10px",
    padding: "12px 16px",
    marginBottom: "10px",
  },
  commentText: {
    fontSize: "15px",
    color: "#1f2937",
    marginBottom: "5px",
  },
  commentMeta: {
    fontSize: "13px",
    color: "#64748b",
  },
  commentActions: {
    marginTop: "6px",
    display: "flex",
    gap: "8px",
  },
  editButton: {
    backgroundColor: "#3b82f6",
    border: "none",
    color: "white",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
  },
  deleteButton: {
    backgroundColor: "#ef4444",
    border: "none",
    color: "white",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
  },
  saveButton: {
    backgroundColor: "#16a34a",
    border: "none",
    color: "white",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
  },
  cancelButton: {
    backgroundColor: "#9ca3af",
    border: "none",
    color: "white",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
  },
  commentInput: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    marginBottom: "10px",
    fontSize: "15px",
    boxSizing: "border-box"
  },
  submitButton: {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px",
  },
  noComment: {
    color: "#6b7280",
    fontStyle: "italic",
  },
  error: {
    color: "#dc2626",
    padding: "20px",
    textAlign: "center",
    fontSize: "16px",
  },
  loading: {
    textAlign: "center",
    color: "#475569",
  },
};
