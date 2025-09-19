import React from 'react';
import Post from './components/Post';
import { posts } from './data/posts';
import './App.css';

function App() {
  return (
    <div className="app-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1 style={{ textAlign: 'center' }}>Local Feed</h1>
      <div className="feed-container">
        {posts.map(post => (
          <Post key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

export default App;