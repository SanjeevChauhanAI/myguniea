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
      <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', gap: '1em', margin: '1.2em 0' }}>
        <img src="/guinea1.jpeg" alt="AI experiment" style={{ width: 90, height: 90, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 2px 8px #ffe0b2' }} />
        <img src="/guinea7.jpeg" alt="Beta tools" style={{ width: 90, height: 90, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 2px 8px #ffe0b2' }} />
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
