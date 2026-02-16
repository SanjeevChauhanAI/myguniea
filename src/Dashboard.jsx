import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const featuredPosts = [
  {
    user: 'PiggyFan123',
    content: 'Remember to check your guinea pig’s water bottle every day!'
  },
  {
    user: 'GuineaGuru',
    content: 'Try hiding veggies in hay for foraging fun.'
  }
];

export default function Dashboard() {
  const [weightLogs, setWeightLogs] = useState([]);
  const [weightInput, setWeightInput] = useState('');
  const [aiInsight, setAiInsight] = useState('Your guinea pig’s weight trend looks great this week!');
  const [question, setQuestion] = useState('');
  const [photo, setPhoto] = useState(null);
  const [reminders] = useState([
    'Refill hay and water',
    'Spot clean bedding',
    'Check for signs of illness',
    'Give floor time and enrichment'
  ]);

  const handleLogWeight = (e) => {
    e.preventDefault();
    if (!weightInput) return;
    setWeightLogs([
      ...weightLogs,
      { date: new Date().toLocaleDateString(), weight: weightInput }
    ]);
    setWeightInput('');
    setAiInsight('Your guinea pig’s weight trend looks great this week!'); // Placeholder
  };

  const handleAskQuestion = (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    // Placeholder for AI Q&A
    alert('AI answer: (example) That is a normal behavior!');
    setQuestion('');
  };

  const handlePhotoUpload = (e) => {
    setPhoto(e.target.files[0]);
  };

  return (
    <div className="dashboard">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2em', margin: '1em 0 1.5em 0', backgroundColor: '#fff', padding: '1.5em', borderRadius: '1.5em', boxShadow: '0 4px 16px rgba(255, 138, 101, 0.3)' }}>
        <h1 style={{ fontSize: '2.5em', margin: 0, color: '#ff7043', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>🐹 My Guinea</h1>
        <div style={{ display: 'flex', gap: '1em' }}>
          <img src="/guinea4.jpeg" alt="Guinea pig dashboard" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
          <img src="/guinea6.jpeg" alt="Guinea pig care" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
        </div>
      </div>
      <h1>Dashboard</h1>
      <nav style={{ marginBottom: '1em' }}>
        <Link to="/">&larr; Back to Home</Link>
      </nav>
      <section>
        <h2>Personalized AI Insights</h2>
        <div style={{ background: '#e0ffe0', padding: '1em', borderRadius: 8 }}>{aiInsight}</div>
      </section>
      <section>
        <h2>Quick Actions</h2>
        <form onSubmit={handleLogWeight} style={{ marginBottom: '1em' }}>
          <label>
            Log Weight (g):
            <input
              type="number"
              value={weightInput}
              onChange={e => setWeightInput(e.target.value)}
              style={{ marginLeft: 8 }}
            />
          </label>
          <button type="submit" style={{ marginLeft: 8 }}>Log</button>
        </form>
        <form onSubmit={handleAskQuestion} style={{ marginBottom: '1em' }}>
          <label>
            Ask a Question:
            <input
              type="text"
              value={question}
              onChange={e => setQuestion(e.target.value)}
              style={{ marginLeft: 8, width: 200 }}
            />
          </label>
          <button type="submit" style={{ marginLeft: 8 }}>Ask</button>
        </form>
        <div style={{ marginBottom: '1em' }}>
          <label>
            Upload a Photo:
            <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ marginLeft: 8 }} />
          </label>
          {photo && <span style={{ marginLeft: 8 }}>Image: {photo.name}</span>}
        </div>
      </section>
      <section>
        <h2>Daily Care Reminders</h2>
        <ul>
          {reminders.map((rem, idx) => <li key={idx}>{rem}</li>)}
        </ul>
      </section>
      <section>
        <h2>Weight Log</h2>
        <ul>
          {weightLogs.map((log, idx) => (
            <li key={idx}>{log.date}: {log.weight}g</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Featured Community Posts & Tips</h2>
        <ul>
          {featuredPosts.map((post, idx) => (
            <li key={idx}><b>{post.user}:</b> {post.content}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
