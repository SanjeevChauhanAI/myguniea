import './App.css';
import { Link } from 'react-router-dom';

function GuineaPigInfo() {
  return (
    <div className="info-container">
      <header className="info-header">
        <h1>About Guinea Pigs</h1>
      </header>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5em', margin: '1.5em 0' }}>
        <div style={{ display: 'flex', gap: '1em', alignItems: 'flex-end' }}>
          <div style={{ textAlign: 'center' }}>
            <img src="/guinea1.jpeg" alt="Guinea pig info" style={{ width: 140, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
            <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Curious explorer</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <img src="/guinea3.jpeg" alt="Guinea pig fun" style={{ width: 180, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
            <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Playful friend</div>
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <img src="/guinea2.jpeg" alt="Guinea pig cute" style={{ width: 160, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
          <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Adorable face</div>
        </div>
      </div>
      <nav style={{ margin: '1em 0' }}>
        <Link to="/">&larr; Back to Home</Link>
      </nav>
      <main className="info-main">
        <section>
          <h2>What are Guinea Pigs?</h2>
          <p>Guinea pigs are small, gentle rodents native to South America. They are popular pets known for their friendly nature and unique vocalizations.</p>
          <h2>Origin</h2>
          <p>
            Guinea pigs didn’t start out as pets—they began as wild little animals living high in the Andes mountains of South America. Long ago, thousands of years before cars or phones existed, people in Peru, Bolivia, and Ecuador started caring for them. These early families raised guinea pigs for food and special celebrations, and over time the animals became calmer and more used to humans.<br /><br />
            As people traveled and traded with other countries, guinea pigs traveled too. When explorers reached South America in the 1500s, they brought guinea pigs back to Europe. Everyone there fell in love with their cute faces and gentle personalities, and that’s how guinea pigs slowly became the cuddly pets we know today.
          </p>
          <h2>Care Tips</h2>
          <ul>
            <li>Provide a spacious, clean cage with fresh bedding.</li>
            <li>Feed a diet of hay, fresh vegetables, and guinea pig pellets.</li>
            <li>Ensure access to clean water at all times.</li>
            <li>Give them daily social interaction and gentle handling.</li>
            <li>Regularly trim their nails and check their health.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}

export default GuineaPigInfo;
