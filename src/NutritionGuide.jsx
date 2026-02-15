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
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.2em', marginBottom: '1.5em' }}>
        <div style={{ display: 'flex', gap: '1em', alignItems: 'flex-end' }}>
          <div style={{ textAlign: 'center' }}>
            <img src="/guinea4.jpeg" alt="Guinea pig eating veggies" style={{ width: 140, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
            <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Veggie lover</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <img src="/guinea5.jpeg" alt="Guinea pig with food" style={{ width: 180, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
            <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Snack time!</div>
          </div>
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
