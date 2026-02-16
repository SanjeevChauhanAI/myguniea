import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./AppModern.css";

export default function AdminPanel() {
  // Content moderation
  const [flaggedContent, setFlaggedContent] = useState([
    { id: 1, user: "PiggyFan123", text: "Is chocolate safe?", flagged: true },
    { id: 2, user: "GuineaGuru", text: "Try onions for variety!", flagged: true }
  ]);

  // AI feedback loop
  const [feedback, setFeedback] = useState([]);
  const [feedbackInput, setFeedbackInput] = useState("");

  // Analytics dashboard
  const analytics = {
    users: 128,
    posts: 342,
    flagged: 7,
    aiInteractions: 89
  };

  // Community management
  const [communityUsers, setCommunityUsers] = useState([
    { name: "PiggyFan123", status: "active" },
    { name: "GuineaGuru", status: "active" },
    { name: "CavyLover", status: "banned" }
  ]);

  const handleFeedbackSubmit = e => {
    e.preventDefault();
    if (!feedbackInput.trim()) return;
    setFeedback([...feedback, { text: feedbackInput, date: new Date().toLocaleString() }]);
    setFeedbackInput("");
  };

  const handleBanUser = idx => {
    setCommunityUsers(users => users.map((u, i) => i === idx ? { ...u, status: "banned" } : u));
  };

  return (
    <div className="admin-panel-page" style={{ maxWidth: 900, margin: '0 auto', padding: '2em' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2em', margin: '1em 0 1.5em 0', backgroundColor: '#fff', padding: '1.5em', borderRadius: '1.5em', boxShadow: '0 4px 16px rgba(255, 138, 101, 0.3)' }}>
        <h1 style={{ fontSize: '2.5em', margin: 0, color: '#ff7043', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>🐹 My Guinea</h1>
        <div style={{ display: 'flex', gap: '1em' }}>
          <img src="/guinea6.jpeg" alt="Admin panel" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
          <img src="/guinea7.jpeg" alt="AI training" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
        </div>
      </div>
      <h1>Admin / AI Training Panel</h1>
      <nav style={{ marginBottom: '1em' }}>
        <Link to="/">&larr; Back to Home</Link>
      </nav>
      <section className="card">
        <h2>Content Moderation</h2>
        <ul>
          {flaggedContent.map(item => (
            <li key={item.id} style={{ marginBottom: '0.7em' }}>
              <b>{item.user}:</b> {item.text} <span style={{ color: '#ff7043' }}>{item.flagged ? "[Flagged]" : ""}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="card">
        <h2>AI Model Feedback Loop</h2>
        <form onSubmit={handleFeedbackSubmit} style={{ marginBottom: '1em' }}>
          <input
            type="text"
            value={feedbackInput}
            onChange={e => setFeedbackInput(e.target.value)}
            placeholder="Submit feedback for AI model..."
            style={{ width: 320 }}
          />
          <button type="submit">Submit</button>
        </form>
        <ul>
          {feedback.map((fb, idx) => (
            <li key={idx}><b>{fb.date}:</b> {fb.text}</li>
          ))}
        </ul>
      </section>
      <section className="card">
        <h2>Analytics Dashboard</h2>
        <ul>
          <li><b>Active Users:</b> {analytics.users}</li>
          <li><b>Posts:</b> {analytics.posts}</li>
          <li><b>Flagged Content:</b> {analytics.flagged}</li>
          <li><b>AI Interactions:</b> {analytics.aiInteractions}</li>
        </ul>
      </section>
      <section className="card">
        <h2>Community Management</h2>
        <ul>
          {communityUsers.map((u, idx) => (
            <li key={u.name} style={{ marginBottom: '0.7em' }}>
              <b>{u.name}</b> - Status: <span style={{ color: u.status === "banned" ? "red" : "green" }}>{u.status}</span>
              {u.status !== "banned" && (
                <button style={{ marginLeft: 12 }} onClick={() => handleBanUser(idx)}>Ban</button>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
