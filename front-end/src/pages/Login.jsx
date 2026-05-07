import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Login({ setLoggedIn }) {
  const [showRegister, setShowRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [registerError, setRegisterError] = useState("");
  const [registerSuccess, setRegisterSuccess] = useState("");

  // Login handler
  const handleLogin = () => {
    // Replace with backend API call using username (name)
    fetch('http://localhost:5000/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: username, password })
    })
      .then(res => res.json())
      .then(data => {
        if (data.token) {
          setLoggedIn(true);
        } else {
          setError(data.error || 'Invalid credentials!');
        }
      })
      .catch(() => setError('Server error!'));
  };

  // Register handler
  const handleRegister = (e) => {
    e.preventDefault();
    setRegisterError("");
    setRegisterSuccess("");
    const { name, email, password, confirm } = registerData;
    if (!name || !email || !password || !confirm) {
      setRegisterError("All fields are required.");
      return;
    }
    if (password !== confirm) {
      setRegisterError("Passwords do not match.");
      return;
    }
    // Send registration data to backend
    fetch('http://localhost:5000/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    })
      .then(res => res.json())
      .then(data => {
        if (data.message) {
          setRegisterSuccess(data.message);
          setRegisterData({ name: "", email: "", password: "", confirm: "" });
          setTimeout(() => setShowRegister(false), 1500);
        } else {
          setRegisterError(data.error || "Registration failed.");
        }
      })
      .catch(() => setRegisterError("Server error!"));
  };

  return (
    <div
      className="App"
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
      }}
    >
  <Navbar cartCount={0} hideActions />

      {/* Center Login/Register box */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center", // centers vertically
        }}
      >
        <div
          className="cart"
          style={{
            minWidth: "320px",
            maxWidth: "350px",
            width: "100%",
            margin: "0 auto",
            padding: "2rem 1rem",
            borderRadius: "16px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            backgroundColor: "white",
          }}
        >
          {!showRegister ? (
            <>
              <h2 style={{ color: "black", textAlign: "center" }}>Login</h2>
              {error && <div className="error-msg">{error}</div>}
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{ color: "black", backgroundColor: "white" }}
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ color: "black", backgroundColor: "white" }}
              />
              <div
                style={{
                  marginTop: "1rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <button
                  onClick={() => setShowRegister(true)}
                  style={{ background: "#1976d2" }}
                >
                  Register
                </button>
                <button
                  onClick={handleLogin}
                  style={{ background: "#222", color: "#fff" }}
                >
                  Login
                </button>
              </div>
            </>
          ) : (
            <form className="register-form" onSubmit={handleRegister}>
              <h2 style={{ color: "black" }}>Register</h2>
              {registerError && <div className="error-msg">{registerError}</div>}
              {registerSuccess && (
                <div className="success-msg">{registerSuccess}</div>
              )}
              <input
                type="text"
                placeholder="Name"
                value={registerData.name}
                onChange={(e) =>
                  setRegisterData({ ...registerData, name: e.target.value })
                }
              />
              <input
                type="email"
                placeholder="Email"
                value={registerData.email}
                onChange={(e) =>
                  setRegisterData({ ...registerData, email: e.target.value })
                }
              />
              <input
                type="password"
                placeholder="Password"
                value={registerData.password}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    password: e.target.value,
                  })
                }
              />
              <input
                type="password"
                placeholder="Confirm Password"
                value={registerData.confirm}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    confirm: e.target.value,
                  })
                }
              />
              <button type="submit">Register</button>
              <div style={{ marginTop: "1rem" }}>
                <button
                  type="button"
                  onClick={() => setShowRegister(false)}
                  style={{ background: "#ff7043" }}
                >
                  Back to Login
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
