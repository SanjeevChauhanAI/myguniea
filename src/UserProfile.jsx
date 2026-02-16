import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./AppModern.css";

const initialProfiles = [
  { id: 1, name: "Pumpkin", age: 2, breed: "Abyssinian" },
  { id: 2, name: "Clover", age: 1, breed: "American" },
];


export default function UserProfile() {
  const [profiles, setProfiles] = useState(initialProfiles);
  const [preferences, setPreferences] = useState({ dailyCare: true, notifications: false });
  const [logs, setLogs] = useState([
    { date: "2026-01-20", note: "Fed veggies, cleaned cage." },
    { date: "2026-01-22", note: "Health check, trimmed nails." },
  ]);
  const [settings, setSettings] = useState({ theme: "light", language: "en" });

  return (
    <div className="user-profile-page" style={{ maxWidth: 800, margin: '0 auto', padding: '2em' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2em', margin: '1em 0 1.5em 0', backgroundColor: '#fff', padding: '1.5em', borderRadius: '1.5em', boxShadow: '0 4px 16px rgba(255, 138, 101, 0.3)' }}>
        <h1 style={{ fontSize: '2.5em', margin: 0, color: '#ff7043', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>🐹 My Guinea</h1>
        <div style={{ display: 'flex', gap: '1em' }}>
          <img src="/guinea1.jpeg" alt="Guinea pig profile" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
          <img src="/guinea2.jpeg" alt="Guinea pig profile" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
        </div>
      </div>
      <h1 style={{ marginBottom: '0.5em' }}>User Profile</h1>
      <nav style={{ marginBottom: '1em' }}>
        <Link to="/">&larr; Back to Home</Link>
      </nav>
      <section className="card">
        <h2>Guinea Pig Profiles</h2>
        <ul>
          {profiles.map((gp) => (
            <li key={gp.id} style={{ marginBottom: '0.7em', fontSize: '1.1em' }}>
              <strong>{gp.name}</strong> <span style={{ color: '#ff7043' }}>(Age: {gp.age}, Breed: {gp.breed})</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="card">
        <h2>Care Preferences</h2>
        <label style={{ display: 'block', marginBottom: 8 }}>
          <input
            type="checkbox"
            checked={preferences.dailyCare}
            onChange={() => setPreferences(p => ({ ...p, dailyCare: !p.dailyCare }))}
            style={{ marginRight: 8 }}
          />
          Daily Care Reminders
        </label>
        <label style={{ display: 'block', marginBottom: 8 }}>
          <input
            type="checkbox"
            checked={preferences.notifications}
            onChange={() => setPreferences(p => ({ ...p, notifications: !p.notifications }))}
            style={{ marginRight: 8 }}
          />
          Notifications
        </label>
      </section>
      <section className="card">
        <h2>Saved Logs & Insights</h2>
        <ul>
          {logs.map((log, idx) => (
            <li key={idx} style={{ marginBottom: '0.7em' }}>
              <strong>{log.date}:</strong> {log.note}
            </li>
          ))}
        </ul>
      </section>
      <section className="card">
        <h2>Personalization Settings</h2>
        <label style={{ display: 'block', marginBottom: 8 }}>
          Theme:
          <select
            value={settings.theme}
            onChange={e => setSettings(s => ({ ...s, theme: e.target.value }))}
            style={{ marginLeft: 8 }}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
        <label style={{ display: 'block', marginBottom: 8 }}>
          Language:
          <select
            value={settings.language}
            onChange={e => setSettings(s => ({ ...s, language: e.target.value }))}
            style={{ marginLeft: 8 }}
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
          </select>
        </label>
      </section>
    </div>
  );
}
