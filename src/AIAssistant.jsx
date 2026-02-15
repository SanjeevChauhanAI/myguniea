import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const suggestedPrompts = [
  'Is this food safe?',
  'Why is my guinea pig squeaking?',
  'Does my guinea pig need a friend?',
  'What should I do for a runny nose?',
  'Is this habitat setup okay?',
  'How often should I trim nails?'
];

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    { from: 'ai', text: 'Hi! I am your Guinea Pig AI Assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [image, setImage] = useState(null);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() && !image) return;
    setMessages([...messages, { from: 'user', text: input, image }]);
    // Placeholder for AI response
    setTimeout(() => {
      setMessages(msgs => [...msgs, { from: 'ai', text: 'AI response: (example) I am here to help!' }]);
    }, 1200);
    setInput('');
    setImage(null);
  };

  const handlePrompt = (prompt) => {
    setInput(prompt);
  };

  const handleImageUpload = (e) => {
    setImage(e.target.files[0]);
  };

  return (
    <div className="ai-assistant">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.2em', marginBottom: '1.5em' }}>
        <div style={{ display: 'flex', gap: '1em', alignItems: 'flex-end' }}>
          <div style={{ textAlign: 'center' }}>
            <img src="/guinea3.jpeg" alt="Guinea pig help" style={{ width: 120, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
            <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Here to help</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <img src="/guinea2.jpeg" alt="Guinea pig chat" style={{ width: 140, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
            <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Let's chat</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <img src="/guinea1.jpeg" alt="Guinea pig AI" style={{ width: 120, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
            <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Smart buddy</div>
          </div>
        </div>
      </div>
      <h1>AI Assistant</h1>
      <nav style={{ marginBottom: '1em' }}>
        <Link to="/">&larr; Back to Home</Link>
      </nav>
      <div style={{ marginBottom: '1em' }}>
        <b>Suggested Prompts:</b>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5em', marginTop: 6 }}>
          {suggestedPrompts.map((prompt, idx) => (
            <button key={idx} onClick={() => handlePrompt(prompt)} style={{ fontSize: '0.95em' }}>{prompt}</button>
          ))}
        </div>
      </div>
      <div style={{ border: '1px solid #ccc', borderRadius: 8, padding: 12, height: 320, overflowY: 'auto', background: '#fafafa', marginBottom: 12 }}>
        {messages.map((msg, idx) => (
          <div key={idx} style={{ margin: '0.5em 0', textAlign: msg.from === 'ai' ? 'left' : 'right' }}>
            <span style={{ fontWeight: msg.from === 'ai' ? 'bold' : 'normal' }}>{msg.from === 'ai' ? 'AI' : 'You'}: </span>
            {msg.text}
            {msg.image && <span style={{ display: 'block', fontSize: '0.9em', color: '#888' }}>Image: {msg.image.name}</span>}
          </div>
        ))}
      </div>
      <form onSubmit={handleSend} style={{ display: 'flex', gap: 8 }}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type your question..."
          style={{ flex: 1 }}
        />
        <input type="file" accept="image/*" onChange={handleImageUpload} />
        <button type="submit">Send</button>
      </form>
      <div style={{ marginTop: 16, color: '#888', fontSize: '0.95em' }}>
        <b>Voice interaction coming soon!</b>
      </div>
    </div>
  );
}
