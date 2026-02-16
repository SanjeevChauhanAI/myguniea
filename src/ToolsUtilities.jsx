import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const emergencyChecklist = [
  'Vet contact info',
  'Critical Care food',
  'Syringe for feeding',
  'Heating pad',
  'Clean towels',
  'Emergency carrier',
  'List of medications',
  'Weighing scale',
  'Fresh water',
  'Hay and pellets',
];

const printableCareSheet = `Guinea Pig Daily Care Sheet\n\n- Fresh hay and water\n- Clean cage\n- Check weight\n- Observe for symptoms\n- Play and enrichment\n- Fresh veggies\n- Record any changes`;

export default function ToolsUtilities() {
  // Weight converter
  const [grams, setGrams] = useState('');
  const [ounces, setOunces] = useState('');

  const convertToOunces = () => {
    if (!grams) return;
    setOunces((parseFloat(grams) * 0.035274).toFixed(2));
  };
  const convertToGrams = () => {
    if (!ounces) return;
    setGrams((parseFloat(ounces) / 0.035274).toFixed(0));
  };

  // Age calculator
  const [birth, setBirth] = useState('');
  const [age, setAge] = useState('');
  const calcAge = () => {
    if (!birth) return;
    const b = new Date(birth);
    const now = new Date();
    let years = now.getFullYear() - b.getFullYear();
    let months = now.getMonth() - b.getMonth();
    if (months < 0) { years--; months += 12; }
    setAge(`${years} year(s), ${months} month(s)`);
  };

  // Print care sheet
  const printSheet = () => {
    const win = window.open('', '', 'width=600,height=600');
    win.document.write(`<pre style='font-size:1.2em;'>${printableCareSheet}</pre>`);
    win.print();
    win.close();
  };

  return (
    <div className="tools-utilities">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2em', margin: '1em 0 1.5em 0', backgroundColor: '#fff', padding: '1.5em', borderRadius: '1.5em', boxShadow: '0 4px 16px rgba(255, 138, 101, 0.3)' }}>
        <h1 style={{ fontSize: '2.5em', margin: 0, color: '#ff7043', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>🐹 My Guinea</h1>
        <div style={{ display: 'flex', gap: '1em' }}>
          <img src="/guinea4.jpeg" alt="Guinea pig tools" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
          <img src="/guinea5.jpeg" alt="Guinea pig utilities" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 12px #ff7043', border: '4px solid #ffccbc' }} />
        </div>
      </div>
      <h1>Tools & Utilities</h1>
      <nav style={{ marginBottom: '1em' }}>
        <Link to="/">&larr; Back to Home</Link>
      </nav>
      <section>
        <h2>Weight Converter</h2>
        <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            type="number"
            value={grams}
            onChange={e => setGrams(e.target.value)}
            placeholder="Grams"
            style={{ width: 100 }}
          />
          <button onClick={convertToOunces}>→ Ounces</button>
          <input
            type="number"
            value={ounces}
            onChange={e => setOunces(e.target.value)}
            placeholder="Ounces"
            style={{ width: 100 }}
          />
          <button onClick={convertToGrams}>→ Grams</button>
        </div>
      </section>
      <section>
        <h2>Age Calculator</h2>
        <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            type="date"
            value={birth}
            onChange={e => setBirth(e.target.value)}
            style={{ width: 140 }}
          />
          <button onClick={calcAge}>Calculate Age</button>
          {age && <span style={{ fontWeight: 600, color: '#ff7043' }}>{age}</span>}
        </div>
      </section>
      <section>
        <h2>Emergency Checklist</h2>
        <ul>
          {emergencyChecklist.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Printable Care Sheets</h2>
        <pre style={{ background: '#fffde7', borderRadius: 8, padding: 10, fontSize: '1em', marginBottom: 10 }}>{printableCareSheet}</pre>
        <button onClick={printSheet}>Print Care Sheet</button>
      </section>
    </div>
  );
}
