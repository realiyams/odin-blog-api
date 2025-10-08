import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role] = useState("AUTHOR"); // default untuk app author
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", {
        name,
        email,
        password,
        role,
      });
      alert("✅ Register berhasil! Silakan login.");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.error || "❌ Register gagal");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        backgroundColor: "#f5f6fa",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "30px",
            color: "#2f3640",
          }}
        >
          Author Register
        </h2>

        <form onSubmit={handleRegister}>
          <div style={{ marginBottom: "20px" }}>
            <label
              htmlFor="name"
              style={{
                display: "block",
                fontWeight: "bold",
                marginBottom: "8px",
                color: "#2f3640",
              }}
            >
              Nama Lengkap
            </label>
            <input
              type="text"
              id="name"
              placeholder="Masukkan nama"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                outline: "none",
                fontSize: "14px",
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label
              htmlFor="email"
              style={{
                display: "block",
                fontWeight: "bold",
                marginBottom: "8px",
                color: "#2f3640",
              }}
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Masukkan email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                outline: "none",
                fontSize: "14px",
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ marginBottom: "25px" }}>
            <label
              htmlFor="password"
              style={{
                display: "block",
                fontWeight: "bold",
                marginBottom: "8px",
                color: "#2f3640",
              }}
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                outline: "none",
                fontSize: "14px",
                boxSizing: 'border-box'
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "6px",
              backgroundColor: "#273c75",
              color: "white",
              fontWeight: "bold",
              fontSize: "15px",
              border: "none",
              cursor: "pointer",
              transition: "background-color 0.2s",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#40739e")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#273c75")}
          >
            Register
          </button>

          <p
            style={{
              textAlign: "center",
              marginTop: "20px",
              color: "#718093",
              fontSize: "14px",
            }}
          >
            Sudah punya akun?{" "}
            <span
              onClick={() => navigate("/login")}
              style={{
                color: "#273c75",
                cursor: "pointer",
                textDecoration: "underline",
              }}
            >
              Login di sini
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
