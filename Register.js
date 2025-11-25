import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config";

export default function Register() {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [role, setRole] = useState("Employee");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault();
    setMsg("");

    const res = await fetch(`${API_URL}/api/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, dob, role, password, confirmPassword }),
    });

    const data = await res.json();

    if (!res.ok) {
      setMsg(data.error);
      return;
    }

    setMsg("Registration successful! Redirecting to login...");

    setTimeout(() => navigate("/login"), 1500);
  };

  return (
    <div className="card">
      <h2>Register</h2>
      <form onSubmit={register}>
        <label>Employee Name
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>

        <label>Date of Birth
          <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} required />
        </label>

        <label>Role
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option>Employee</option>
            <option>Admin</option>
          </select>
        </label>

        <label>Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>

        <label>Confirm Password
          <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
        </label>

        <button type="submit">Register</button>
      </form>

      {msg && <p className="msg">{msg}</p>}
    </div>
  );
}
