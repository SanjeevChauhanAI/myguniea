

import { Link } from 'react-router-dom';
import './AppModern.css';

function App() {
  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Welcome to My Guinea Web App</h1>
        <p>Your one-stop solution for all things Guinea!</p>
        <nav>
          <Link to="/guinea-pig-info">Guinea Pig Info</Link> |{' '}
          <Link to="/nutrition-guide">Nutrition Guide</Link> |{' '}
          <Link to="/habitat-environment">Habitat & Environment</Link> |{' '}
          <Link to="/enrichment-activities">Enrichment & Activities</Link> |{' '}
          <Link to="/health-wellness">❤️ Health & Wellness</Link> |{' '}
          <Link to="/tools-utilities">🛠️ Tools & Utilities</Link> |{' '}
          <Link to="/community-hub">Community Hub</Link> |{' '}
          <Link to="/dashboard">Dashboard</Link> |{' '}
          <Link to="/user-profile">👤 User Profile</Link> |{' '}
          <Link to="/admin-panel">🛡️ Admin/AI Training Panel</Link> |{' '}
          <Link to="/voice-care-mode">🎤 Voice First Care Mode</Link> |{' '}
          <Link to="/ai-experiment-zone">🧪 AI Experiment Zone</Link> |{' '}
          <Link to="/growth-journey">🐾 Guinea Pig Growth Journey</Link> |{' '}
          <Link to="/knowledge-base">📚 Knowledge Base</Link> |{' '}
          <Link to="/ai-assistant">🤖 AI Assistant</Link>
        </nav>
      </header>
      <main className="home-main">
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-start', gap: '0.7em', margin: '1.2em 0 1.8em 0' }}>
          <img src="/guinea1.jpeg" alt="Guinea pig eating" style={{ width: 90, height: 90, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 2px 8px #ffe0b2' }} />
          <img src="/guinea2.jpeg" alt="Guinea pig making a face" style={{ width: 90, height: 90, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 2px 8px #ffe0b2' }} />
          <img src="/guinea3.jpeg" alt="Guinea pigs playing" style={{ width: 90, height: 90, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 2px 8px #ffe0b2' }} />
        </div>
        <section>
          <h2>🤖 AI Assistant</h2>
          <p>
            Chat with our AI Assistant for care questions, upload images for food or habitat checks, and try suggested prompts! <Link to="/ai-assistant">Go to AI Assistant &rarr;</Link>
          </p>
          <h2>📚 Knowledge Base</h2>
          <p>
            Explore articles on guinea pig care, health, bonding, and grooming. Use natural language search and get quick AI summaries for easy reading. <Link to="/knowledge-base">Go to Knowledge Base &rarr;</Link>
          </p>
          <h2>About</h2>
          <p>
            My Guinea Web App is designed to make guinea pig care simple, reliable, and enjoyable for everyone — from first‑time owners to long‑time enthusiasts. This platform brings together trusted information, modern design, and smart AI tools to help you understand your guinea pig’s needs with confidence.<br /><br />
            Our goal is to create a space where you can learn, explore, and take better care of your furry companions. Whether you’re checking if a food is safe, improving your guinea pig’s habitat, or discovering new enrichment ideas, everything you need is organized in one easy‑to‑use place.<br /><br />
            This app is continuously growing, with new features and smarter AI assistance being added over time. Your guinea pigs deserve the best, and we’re here to help you give it to them.
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;
