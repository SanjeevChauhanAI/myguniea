import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const initialPosts = [
  {
    id: 1,
    user: 'PiggyFan123',
    content: 'What veggies do your guinea pigs love the most?',
    image: null,
    aiCheck: 'Safe and accurate',
    replies: [
      { user: 'CavyLover', content: 'Mine love bell peppers and parsley!' }
    ]
  },
  {
    id: 2,
    user: 'GuineaGuru',
    content: 'Check out my new cage setup!',
    image: null,
    aiCheck: 'Safe and accurate',
    replies: []
  }
];

export default function CommunityHub() {
  const [posts, setPosts] = useState(initialPosts);
  const [newPost, setNewPost] = useState('');
  const [newImage, setNewImage] = useState(null);
  const [trending, setTrending] = useState(['Best bedding?', 'Favorite treats', 'DIY toys', 'Introducing new piggies']);

  const handlePost = (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;
    setPosts([
      {
        id: Date.now(),
        user: 'You',
        content: newPost,
        image: newImage,
        aiCheck: 'AI: No issues detected',
        replies: []
      },
      ...posts
    ]);
    setNewPost('');
    setNewImage(null);
  };

  const handleImageUpload = (e) => {
    setNewImage(e.target.files[0]);
  };

  return (
    <div className="community-hub">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.2em', marginBottom: '1.5em' }}>
        <div style={{ display: 'flex', gap: '1em', alignItems: 'flex-end' }}>
          <div style={{ textAlign: 'center' }}>
            <img src="/guinea2.jpeg" alt="Guinea pig discussion" style={{ width: 140, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
            <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Let's chat!</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <img src="/guinea5.jpeg" alt="Guinea pig sharing" style={{ width: 180, borderRadius: 12, boxShadow: '0 2px 8px #ccc' }} />
            <div style={{ fontSize: '0.95em', color: '#7a5c2c' }}>Sharing tips</div>
          </div>
        </div>
      </div>
      <h1>Community Hub</h1>
      <nav style={{ marginBottom: '1em' }}>
        <Link to="/">&larr; Back to Home</Link>
      </nav>
      <section>
        <h2>Trending Topics</h2>
        <ul>
          {trending.map((topic, idx) => (
            <li key={idx}>#{topic}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Share a Post or Tip</h2>
        <form onSubmit={handlePost}>
          <textarea
            value={newPost}
            onChange={e => setNewPost(e.target.value)}
            placeholder="Share a question, tip, or photo..."
            rows={3}
            style={{ width: '100%', maxWidth: 400 }}
          />
          <br />
          <input type="file" accept="image/*" onChange={handleImageUpload} />
          <br />
          <button type="submit">Post</button>
        </form>
      </section>
      <section>
        <h2>Recent Posts & Discussions</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {posts.map(post => (
            <li key={post.id} style={{ border: '1px solid #ccc', margin: '1em 0', padding: '1em' }}>
              <b>{post.user}</b>: {post.content}
              {post.image && <div><i>Image: {post.image.name}</i></div>}
              <div style={{ fontSize: '0.9em', color: 'green' }}>{post.aiCheck}</div>
              {post.replies.length > 0 && (
                <ul style={{ marginTop: '0.5em' }}>
                  {post.replies.map((reply, idx) => (
                    <li key={idx}><b>{reply.user}</b>: {reply.content}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
