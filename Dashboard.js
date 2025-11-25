import React from "react";

export default function Dashboard({ user, onLogout }) {
  return (
    <div className="card">
      <h2>{user.role} Dashboard</h2>

      <p><b>Name:</b> {user.name}</p>
      <p><b>Date of Birth:</b> {user.dob}</p>
      <p><b>Role:</b> {user.role}</p>

      <button onClick={onLogout}>Logout</button>
    </div>
  );
}