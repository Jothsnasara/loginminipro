import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!name || !email || !username || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/register", {
        name,
        email,
        username,
        password
      });

      alert(res.data.message);

      // Use username returned from backend when available (fallback to local username)
      const uname = res.data.username || username;

      // Navigate to OTP page and pass username
      navigate("/verify-otp", { state: { username: uname } });
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#6a4ff7"
      }}
    >
      <div
        style={{
          width: "450px",
          height: "450px",
          background: "#0fa36b",
          borderRadius: "50%",
          padding: "30px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <h2 style={{ color: "white" }}>Register</h2>

        <input
          style={{
            width: "70%",
            padding: "10px",
            margin: "6px 0",
            borderRadius: "20px",
            border: "none",
            outline: "none"
          }}
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          style={{
            width: "70%",
            padding: "10px",
            margin: "6px 0",
            borderRadius: "20px",
            border: "none",
            outline: "none"
          }}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          style={{
            width: "70%",
            padding: "10px",
            margin: "6px 0",
            borderRadius: "20px",
            border: "none",
            outline: "none"
          }}
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          style={{
            width: "70%",
            padding: "10px",
            margin: "6px 0",
            borderRadius: "20px",
            border: "none",
            outline: "none"
          }}
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          style={{
            width: "70%",
            padding: "10px",
            marginTop: "10px",
            borderRadius: "20px",
            border: "none",
            background: "white",
            color: "#0fa36b",
            fontWeight: "bold",
            cursor: "pointer"
          }}
          onClick={handleRegister}
        >
          Register
        </button>
      </div>
    </div>
  );
}

export default Register;
