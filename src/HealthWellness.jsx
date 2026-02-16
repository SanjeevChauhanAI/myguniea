import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const initialLogs = [
  { date: '2026-01-10', vet: 'Dr. Smith', notes: 'Annual checkup, all good!' },
  { date: '2025-11-02', vet: 'Dr. Lee', notes: 'Treated for mites, prescribed ointment.' }
];

export default function HealthWellness() {
  const [weights, setWeights] = useState([
    { date: '2026-01-01', value: 950 },
    { date: '2026-01-08', value: 960 },
    { date: '2026-01-15', value: 965 }
  ]);
  const [weightInput, setWeightInput] = useState('');
  const [logs, setLogs] = useState(initialLogs);
  const [logInput, setLogInput] = useState({ date: '', vet: '', notes: '' });
  const [meds, setMeds] = useState([]);
  const [medInput, setMedInput] = useState('');
  const [symptom, setSymptom] = useState('');
  const [aiResult, setAiResult] = useState('');

  // Simple graph using emoji bars for demo
  const renderGraph = () => (
    <div style={{ margin: '1em 0' }}>
      {weights.map((w, idx) => (
        <div key={idx} style={{ fontFamily: 'monospace', fontSize: '1em' }}>
          {w.date}: <span style={{ color: '#ff7043' }}>{'▉'.repeat(Math.round(w.value / 20))}</span> {w.value}g
        </div>
      ))}
    </div>
  );

  const addWeight = e => {
    e.preventDefault();
    if (!weightInput) return;
    setWeights([...weights, { date: new Date().toISOString().slice(0, 10), value: parseInt(weightInput) }]);
    setWeightInput('');
  };

  const addLog = e => {
    e.preventDefault();
    if (!logInput.date || !logInput.vet) return;
    setLogs([{ ...logInput }, ...logs]);
    setLogInput({ date: '', vet: '', notes: '' });
  };

  const addMed = e => {
    e.preventDefault();
    if (!medInput) return;
    setMeds([...meds, { name: medInput, date: new Date().toLocaleDateString() }]);
    setMedInput('');
  };

  const checkSymptom = e => {
    e.preventDefault();
    if (!symptom) return;
    setAiResult('AI: (example) This symptom may be mild, but if it persists or worsens, consult your vet.');
  };

  return (
    <div className="health-wellness">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2em', margin: '1em 0 1.5em 0', backgroundColor: '#fff', padding: '1.5em', borderRadius: '1.5em', boxShadow: '0 4px 16px rgba(255, 138, 101, 0.3)' }}>
        <h1 style={{ fontSize: '2.5em', margin: 0, color: '#ff7043', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>🐹 My Guinea</h1>
        <div style={{ display: 'flex', gap: '1em' }}>
          <img src="/guinea4.jpeg" alt="Guinea pig health" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
          <img src="/guinea5.jpeg" alt="Guinea pig wellness" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
        </div>
      </div>
      <h1>Health & Wellness</h1>
      <nav style={{ marginBottom: '1em' }}>
        <Link to="/">&larr; Back to Home</Link>
      </nav>
      <section>
        <h2>Weight Tracking</h2>
        {renderGraph()}
        <form onSubmit={addWeight} style={{ marginBottom: '1em' }}>
          <input
            type="number"
            value={weightInput}
            onChange={e => setWeightInput(e.target.value)}
            placeholder="Enter weight (g)"
            style={{ width: 120 }}
          />
          <button type="submit">Add</button>
        </form>
      </section>
      <section>
        <h2>Symptom Checker</h2>
        <form onSubmit={checkSymptom} style={{ marginBottom: '1em' }}>
          <input
            type="text"
            value={symptom}
            onChange={e => setSymptom(e.target.value)}
            placeholder="Describe a symptom..."
            style={{ width: 220 }}
          />
          <button type="submit">Ask AI about symptoms</button>
        </form>
        {aiResult && <div style={{ background: '#fff3e0', borderRadius: 8, padding: 10, marginBottom: 10 }}>{aiResult}</div>}
      </section>
      <section>
        <h2>Vet Visit Logs</h2>
        <form onSubmit={addLog} style={{ marginBottom: '1em' }}>
          <input
            type="date"
            value={logInput.date}
            onChange={e => setLogInput({ ...logInput, date: e.target.value })}
            style={{ width: 120 }}
          />
          <input
            type="text"
            value={logInput.vet}
            onChange={e => setLogInput({ ...logInput, vet: e.target.value })}
            placeholder="Vet name"
            style={{ width: 120 }}
          />
          <input
            type="text"
            value={logInput.notes}
            onChange={e => setLogInput({ ...logInput, notes: e.target.value })}
            placeholder="Notes"
            style={{ width: 180 }}
          />
          <button type="submit">Add Log</button>
        </form>
        <ul>
          {logs.map((log, idx) => (
            <li key={idx}><b>{log.date}</b> - {log.vet}: {log.notes}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Medication Reminders</h2>
        <form onSubmit={addMed} style={{ marginBottom: '1em' }}>
          <input
            type="text"
            value={medInput}
            onChange={e => setMedInput(e.target.value)}
            placeholder="Medication name"
            style={{ width: 180 }}
          />
          <button type="submit">Add Reminder</button>
        </form>
        <ul>
          {meds.map((med, idx) => (
            <li key={idx}>{med.name} (added {med.date})</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
