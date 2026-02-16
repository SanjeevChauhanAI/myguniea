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
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2em', margin: '1em 0 1.5em 0', backgroundColor: '#fff', padding: '1.5em', borderRadius: '1.5em', boxShadow: '0 4px 16px rgba(255, 138, 101, 0.3)' }}>
        <h1 style={{ fontSize: '2.5em', margin: 0, color: '#ff7043', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>🐹 My Guinea</h1>
        <div style={{ display: 'flex', gap: '1em' }}>
          <img src="/guinea1.jpeg" alt="Guinea pig reading" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
          <img src="/guinea2.jpeg" alt="Guinea pig learning" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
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
