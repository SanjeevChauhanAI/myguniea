import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const articles = [
  {
    id: 1,
    title: 'Guinea Pig Care Basics',
    category: 'care',
    content: 'Guinea pigs need a clean, spacious cage, fresh hay, veggies, and daily social time. Always provide clean water and safe bedding.'
  },
  {
    id: 2,
    title: 'Health: Signs of Illness',
    category: 'health',
    content: 'Watch for changes in eating, droppings, or behavior. Lethargy, weight loss, or labored breathing require a vet visit.'
  },
  {
    id: 3,
    title: 'Bonding With Your Guinea Pig',
    category: 'bonding',
    content: 'Sit quietly, offer treats, and speak softly. Let your guinea pig come to you. Patience builds trust.'
  },
  {
    id: 4,
    title: 'Grooming & Nail Trimming',
    category: 'grooming',
    content: 'Brush long-haired breeds weekly. Trim nails every 3-4 weeks. Use small animal clippers and avoid the quick.'
  }
];

function getAISummary(text) {
  // Placeholder for AI summary
  if (text.length > 60) return text.slice(0, 60) + '...';
  return text;
}

export default function KnowledgeBase() {
  const [search, setSearch] = useState('');
  const filtered = articles.filter(a =>
    a.title.toLowerCase().includes(search.toLowerCase()) ||
    a.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="knowledge-base">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.2em', marginBottom: '1.5em' }}>
        <div style={{ display: 'flex', gap: '1em', alignItems: 'flex-end' }}>
          <div style={{ textAlign: 'center' }}>
            <img src="/guinea1.jpeg" alt="Guinea pig reading" style={{ width: 140, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
            <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Bookworm</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <img src="/guinea2.jpeg" alt="Guinea pig learning" style={{ width: 180, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
            <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Always learning</div>
          </div>
        </div>
      </div>
      <h1>📚 Knowledge Base</h1>
      <nav style={{ marginBottom: '1em' }}>
        <Link to="/">&larr; Back to Home</Link>
      </nav>
      <input
        type="text"
        placeholder="Search articles (e.g. 'How often should I trim nails?')"
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ width: 350, marginBottom: 20 }}
      />
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filtered.map(article => (
          <li key={article.id} style={{ border: '1px solid #ccc', borderRadius: 8, margin: '1em 0', padding: '1em' }}>
            <h3>{article.title}</h3>
            <div><b>AI Summary:</b> {getAISummary(article.content)}</div>
            <details>
              <summary>Read full article</summary>
              <p>{article.content}</p>
            </details>
          </li>
        ))}
        {filtered.length === 0 && <li>No articles found.</li>}
      </ul>
    </div>
  );
}
