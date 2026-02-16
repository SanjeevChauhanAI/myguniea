import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function NutritionGuide() {
  const [selectedTab, setSelectedTab] = useState('safeUnsafe');
  const [image, setImage] = useState(null);
  const [scanResult, setScanResult] = useState('');

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setScanResult('');
    // Placeholder: Integrate AI food scanner API here
    setTimeout(() => setScanResult('AI scan result: (example) Safe for guinea pigs!'), 1500);
  };

  return (
    <div className="nutrition-guide">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2em', margin: '1em 0 1.5em 0', backgroundColor: '#fff', padding: '1.5em', borderRadius: '1.5em', boxShadow: '0 4px 16px rgba(255, 138, 101, 0.3)' }}>
        <h1 style={{ fontSize: '2.5em', margin: 0, color: '#ff7043', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>🐹 My Guinea</h1>
        <div style={{ display: 'flex', gap: '1em' }}>
          <img src="/guinea4.jpeg" alt="Guinea pig eating" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
          <img src="/guinea5.jpeg" alt="Guinea pig with food" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
        </div>
      </div>
      <h1>Nutrition Guide</h1>
      <nav style={{ marginBottom: '1em' }}>
        <Link to="/">&larr; Back to Home</Link>
      </nav>
      <nav>
        <button onClick={() => setSelectedTab('safeUnsafe')}>Safe vs Unsafe Foods</button>
        <button onClick={() => setSelectedTab('portion')}>Portion Recommendations</button>
        <button onClick={() => setSelectedTab('mealPlanner')}>Weekly Meal Planner</button>
        <button onClick={() => setSelectedTab('scanner')}>AI Food Scanner</button>
      </nav>
      <div className="tab-content">
        {selectedTab === 'safeUnsafe' && (
          <section>
            <h2>Safe vs Unsafe Foods</h2>
            <ul>
              <li><b>Safe:</b> Romaine lettuce, bell peppers, carrots, cucumber, apple (no seeds), hay, pellets</li>
              <li><b>Unsafe:</b> Iceberg lettuce, potatoes, onions, garlic, chocolate, dairy, meat, seeds</li>
            </ul>
          </section>
        )}
        {selectedTab === 'portion' && (
          <section>
            <h2>Portion Recommendations</h2>
            <ul>
              <li>Hay: Unlimited, always available</li>
              <li>Pellets: 1/8 cup per day</li>
              <li>Fresh veggies: 1 cup per day</li>
              <li>Fruits: Small slice, 1-2 times per week</li>
            </ul>
          </section>
        )}
        {selectedTab === 'mealPlanner' && (
          <section>
            <h2>Weekly Meal Planner</h2>
            <p>Example:</p>
            <ul>
              <li>Monday: Romaine, bell pepper, carrot</li>
              <li>Tuesday: Green leaf, cucumber, apple (small)</li>
              <li>Wednesday: Romaine, parsley, zucchini</li>
              <li>Thursday: Green leaf, bell pepper, carrot</li>
              <li>Friday: Romaine, cilantro, cucumber</li>
              <li>Saturday: Green leaf, bell pepper, strawberry (small)</li>
              <li>Sunday: Romaine, carrot, apple (small)</li>
            </ul>
          </section>
        )}
        {selectedTab === 'scanner' && (
          <section>
            <h2>AI Food Scanner</h2>
            <input type="file" accept="image/*" onChange={handleImageUpload} />
            {image && <p>Image uploaded: {image.name}</p>}
            {scanResult && <p>{scanResult}</p>}
            {!scanResult && image && <p>Scanning...</p>}
          </section>
        )}
      </div>
    </div>
  );
}
