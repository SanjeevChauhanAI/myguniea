import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./AppModern.css";

export default function AIExperimentZone() {
  // Example beta tool: AI Name Generator
  const [petName, setPetName] = useState("");
  const [generatedName, setGeneratedName] = useState("");
  const handleGenerateName = () => {
    // Placeholder for AI name generation
    setGeneratedName("CavySpark (beta)");
  };

  // Example experimental model: Mood Detector
  const [moodInput, setMoodInput] = useState("");
  const [moodResult, setMoodResult] = useState("");
  const handleDetectMood = () => {
    // Placeholder for AI mood detection
    setMoodResult("Happy & playful (experimental)");
  };

  return (
    <div className="ai-experiment-zone-page" style={{ maxWidth: 700, margin: '0 auto', padding: '2em' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2em', margin: '1em 0 1.5em 0', backgroundColor: '#fff', padding: '1.5em', borderRadius: '1.5em', boxShadow: '0 4px 16px rgba(255, 138, 101, 0.3)' }}>
        <h1 style={{ fontSize: '2.5em', margin: 0, color: '#ff7043', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>🐹 My Guinea</h1>
        <div style={{ display: 'flex', gap: '1em' }}>
          <img src="/guinea1.jpeg" alt="AI experiment" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
          <img src="/guinea7.jpeg" alt="Beta tools" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
        </div>
      </div>
      <h1>🧪 AI Experiment Zone</h1>
      <nav style={{ marginBottom: '1em' }}>
        <Link to="/">&larr; Back to Home</Link>
      </nav>
      <section className="card">
        <h2>Beta Tools</h2>
        <div style={{ marginBottom: '1em' }}>
          <label>Try the AI Pet Name Generator:</label>
          <input
            type="text"
            value={petName}
            onChange={e => setPetName(e.target.value)}
            placeholder="Describe your guinea pig..."
            style={{ marginLeft: 8, width: 220 }}
          />
          <button onClick={handleGenerateName} style={{ marginLeft: 8 }}>Generate Name</button>
        </div>
        {generatedName && <div style={{ fontWeight: 600, color: '#ff7043' }}>Suggested Name: {generatedName}</div>}
      </section>
      <section className="card">
        <h2>Experimental Models</h2>
        <div style={{ marginBottom: '1em' }}>
          <label>AI Mood Detector:</label>
          <input
            type="text"
            value={moodInput}
            onChange={e => setMoodInput(e.target.value)}
            placeholder="Describe behavior..."
            style={{ marginLeft: 8, width: 220 }}
          />
          <button onClick={handleDetectMood} style={{ marginLeft: 8 }}>Detect Mood</button>
        </div>
        {moodResult && <div style={{ fontWeight: 600, color: '#ff7043' }}>Result: {moodResult}</div>}
      </section>
      <section className="card">
        <h2>More Experiments Coming Soon!</h2>
        <div style={{ color: '#888', fontSize: '0.95em' }}>
          Try new features and help us improve by sharing feedback.
        </div>
      </section>
    </div>
  );
}
