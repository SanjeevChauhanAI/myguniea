import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./AppModern.css";

const initialMilestones = [
  { date: "2025-12-01", event: "Adopted Pumpkin" },
  { date: "2026-01-10", event: "First vet checkup" },
  { date: "2026-02-05", event: "Learned to eat veggies" },
];

const initialPhotos = [
  { src: "/guinea1.jpeg", caption: "First day home" },
  { src: "/guinea2.jpeg", caption: "Exploring the cage" },
  { src: "/guinea3.jpeg", caption: "Playtime!" },
];

const initialHealth = [
  { date: "2026-01-01", weight: 950 },
  { date: "2026-01-08", weight: 960 },
  { date: "2026-01-15", weight: 965 },
];

export default function GrowthJourney() {
  const [milestones, setMilestones] = useState(initialMilestones);
  const [photos, setPhotos] = useState(initialPhotos);
  const [health, setHealth] = useState(initialHealth);
  const [weightInput, setWeightInput] = useState("");

  const addWeight = e => {
    e.preventDefault();
    if (!weightInput) return;
    setHealth([...health, { date: new Date().toISOString().slice(0, 10), weight: parseInt(weightInput) }]);
    setWeightInput("");
  };

  return (
    <div className="growth-journey-page" style={{ maxWidth: 800, margin: '0 auto', padding: '2em' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2em', margin: '1em 0 1.5em 0', backgroundColor: '#fff', padding: '1.5em', borderRadius: '1.5em', boxShadow: '0 4px 16px rgba(255, 138, 101, 0.3)' }}>
        <h1 style={{ fontSize: '2.5em', margin: 0, color: '#ff7043', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>🐹 My Guinea</h1>
        <div style={{ display: 'flex', gap: '1em' }}>
          <img src="/guinea1.jpeg" alt="Growth journey" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
          <img src="/guinea2.jpeg" alt="Milestones" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
        </div>
      </div>
      <h1>Guinea Pig Growth Journey</h1>
      <nav style={{ marginBottom: '1em' }}>
        <Link to="/">&larr; Back to Home</Link>
      </nav>
      <section className="card">
        <h2>Timeline of Milestones</h2>
        <ul>
          {milestones.map((m, idx) => (
            <li key={idx}><b>{m.date}:</b> {m.event}</li>
          ))}
        </ul>
      </section>
      <section className="card">
        <h2>Photo Gallery</h2>
        <div style={{ display: 'flex', gap: '1em', flexWrap: 'wrap', marginBottom: '1em' }}>
          {photos.map((p, idx) => (
            <div key={idx} style={{ textAlign: 'center' }}>
              <img src={p.src} alt={p.caption} style={{ width: 120, height: 90, objectFit: 'cover', borderRadius: 12, boxShadow: '0 2px 8px #ffe0b2' }} />
              <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>{p.caption}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="card">
        <h2>Health Trends</h2>
        <form onSubmit={addWeight} style={{ marginBottom: '1em' }}>
          <input
            type="number"
            value={weightInput}
            onChange={e => setWeightInput(e.target.value)}
            placeholder="Enter weight (g)"
            style={{ width: 120 }}
          />
          <button type="submit">Add Weight</button>
        </form>
        <ul>
          {health.map((h, idx) => (
            <li key={idx}>{h.date}: {h.weight}g</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
