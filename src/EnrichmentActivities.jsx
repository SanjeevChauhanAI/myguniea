import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function EnrichmentActivities() {
  const [selectedTab, setSelectedTab] = useState('toys');
  const [behaviorInput, setBehaviorInput] = useState('');
  const [aiResult, setAiResult] = useState('');
  const [floorTimes, setFloorTimes] = useState([]);
  const [startTime, setStartTime] = useState(null);

  const toySuggestions = [
    'Tunnels and hideouts',
    'Chew toys (wood, hay, cardboard)',
    'Foraging mats',
    'Paper bags and boxes',
    'Willow balls',
  ];

  const handleStartFloorTime = () => {
    setStartTime(Date.now());
  };

  const handleEndFloorTime = () => {
    if (startTime) {
      const endTime = Date.now();
      setFloorTimes([
        ...floorTimes,
        { start: new Date(startTime), end: new Date(endTime) }
      ]);
      setStartTime(null);
    }
  };

  const handleBehaviorSubmit = (e) => {
    e.preventDefault();
    // Placeholder for AI behavior interpreter
    setAiResult('Popcorning means your guinea pig is happy and excited!');
  };

  return (
    <div className="enrichment-activities">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.2em', marginBottom: '1.5em' }}>
        <div style={{ display: 'flex', gap: '1em', alignItems: 'flex-end' }}>
          <div style={{ textAlign: 'center' }}>
            <img src="/guinea1.jpeg" alt="Guinea pig playing" style={{ width: 140, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
            <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Playtime!</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <img src="/guinea3.jpeg" alt="Guinea pig making faces" style={{ width: 180, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
            <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Silly faces</div>
          </div>
        </div>
      </div>
      <h1>Enrichment & Activities</h1>
      <nav style={{ marginBottom: '1em' }}>
        <Link to="/">&larr; Back to Home</Link>
      </nav>
      <nav>
        <button onClick={() => setSelectedTab('toys')}>Toy Suggestions</button>
        <button onClick={() => setSelectedTab('floorTime')}>Floor Time Tracker</button>
        <button onClick={() => setSelectedTab('insights')}>Behavior Insights</button>
        <button onClick={() => setSelectedTab('aiInterpreter')}>AI Behavior Interpreter</button>
      </nav>
      <div className="tab-content">
        {selectedTab === 'toys' && (
          <section>
            <h2>Toy Suggestions</h2>
            <ul>
              {toySuggestions.map((toy, idx) => (
                <li key={idx}>{toy}</li>
              ))}
            </ul>
          </section>
        )}
        {selectedTab === 'floorTime' && (
          <section>
            <h2>Floor Time Tracker</h2>
            <button onClick={handleStartFloorTime} disabled={!!startTime}>Start Floor Time</button>
            <button onClick={handleEndFloorTime} disabled={!startTime}>End Floor Time</button>
            <ul>
              {floorTimes.map((ft, idx) => (
                <li key={idx}>
                  {ft.start.toLocaleString()} - {ft.end.toLocaleString()} ({((ft.end - ft.start) / 60000).toFixed(1)} min)
                </li>
              ))}
            </ul>
          </section>
        )}
        {selectedTab === 'insights' && (
          <section>
            <h2>Behavior Insights</h2>
            <ul>
              <li><b>Popcorning:</b> Joyful jumping, sign of happiness</li>
              <li><b>Chutting:</b> Content, relaxed vocalization</li>
              <li><b>Teeth chattering:</b> Annoyed or warning</li>
              <li><b>Purring:</b> Can mean contentment or annoyance (check body language)</li>
            </ul>
          </section>
        )}
        {selectedTab === 'aiInterpreter' && (
          <section>
            <h2>AI Behavior Interpreter</h2>
            <form onSubmit={handleBehaviorSubmit}>
              <input
                type="text"
                value={behaviorInput}
                onChange={e => setBehaviorInput(e.target.value)}
                placeholder="Describe your guinea pig's behavior..."
                style={{ width: '300px' }}
              />
              <button type="submit">Interpret</button>
            </form>
            {aiResult && <p>{aiResult}</p>}
          </section>
        )}
      </div>
    </div>
  );
}
