import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config";

export default function Login({ setUser }) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      const res = await fetch(`${API_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMsg(data.error || "Invalid credentials");
        return;
      }

      setUser(data.user);
      navigate("/home");
    } catch (err) {
      setMsg("Failed to connect to backend.");
    }
  };

  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={login}>
        <label>Employee Name
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>

        <label>Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>

        <button type="submit">Login</button>
      </form>

      {msg && <p className="msg">{msg}</p>}
    </div>
  );
}
