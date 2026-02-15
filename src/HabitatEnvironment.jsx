import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function HabitatEnvironment() {
  const [selectedTab, setSelectedTab] = useState('cage');
  const [image, setImage] = useState(null);
  const [evalResult, setEvalResult] = useState('');

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setEvalResult('');
    // Placeholder: Integrate AI habitat evaluator API here
    setTimeout(() => setEvalResult('AI evaluation: (example) Add more hiding spots and use paper-based bedding.'), 1500);
  };

  return (
    <div className="habitat-environment">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.2em', marginBottom: '1.5em' }}>
        <div style={{ display: 'flex', gap: '1em', alignItems: 'flex-end' }}>
          <div style={{ textAlign: 'center' }}>
            <img src="/guinea6.jpeg" alt="Guinea pig in habitat" style={{ width: 140, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
            <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Cozy home</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <img src="/guinea7.jpeg" alt="Guinea pig exploring" style={{ width: 180, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
            <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Explorer mode</div>
          </div>
        </div>
      </div>
      <h1>Habitat & Environment</h1>
      <nav style={{ marginBottom: '1em' }}>
        <Link to="/">&larr; Back to Home</Link>
      </nav>
      <nav>
        <button onClick={() => setSelectedTab('cage')}>Cage Setup Guide</button>
        <button onClick={() => setSelectedTab('cleaning')}>Cleaning Schedule</button>
        <button onClick={() => setSelectedTab('bedding')}>Bedding Recommendations</button>
        <button onClick={() => setSelectedTab('evaluator')}>AI Habitat Evaluator</button>
      </nav>
      <div className="tab-content">
        {selectedTab === 'cage' && (
          <section>
            <h2>Cage Setup Guide</h2>
            <ul>
              <li>Minimum size: 7.5 sq ft for 1-2 guinea pigs</li>
              <li>Solid floor (no wire bottoms)</li>
              <li>Provide hiding spots, tunnels, and toys</li>
              <li>Place cage away from direct sunlight and drafts</li>
            </ul>
          </section>
        )}
        {selectedTab === 'cleaning' && (
          <section>
            <h2>Cleaning Schedule</h2>
            <ul>
              <li>Spot clean daily: Remove soiled bedding and uneaten food</li>
              <li>Full clean weekly: Replace all bedding, wash cage and accessories</li>
              <li>Disinfect monthly: Use pet-safe disinfectant</li>
            </ul>
          </section>
        )}
        {selectedTab === 'bedding' && (
          <section>
            <h2>Bedding Recommendations</h2>
            <ul>
              <li>Paper-based bedding: Absorbent and safe</li>
              <li>Avoid cedar and pine shavings: Harmful fumes</li>
              <li>Fleece liners: Washable and reusable</li>
            </ul>
          </section>
        )}
        {selectedTab === 'evaluator' && (
          <section>
            <h2>AI Habitat Evaluator</h2>
            <input type="file" accept="image/*" onChange={handleImageUpload} />
            {image && <p>Image uploaded: {image.name}</p>}
            {evalResult && <p>{evalResult}</p>}
            {!evalResult && image && <p>Evaluating...</p>}
          </section>
        )}
      </div>
    </div>
  );
}
