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
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.2em', marginBottom: '1.5em' }}>
        <div style={{ display: 'flex', gap: '1em', alignItems: 'flex-end' }}>
          <div style={{ textAlign: 'center' }}>
            <img src="/guinea4.jpeg" alt="Guinea pig dashboard" style={{ width: 140, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
            <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Healthy & happy</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <img src="/guinea6.jpeg" alt="Guinea pig care" style={{ width: 180, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
            <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Daily checkup</div>
          </div>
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
