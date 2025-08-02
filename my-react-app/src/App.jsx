import React from 'react';
import PostList from './components/PostList';
import NewPost from './components/NewPost';

function App() {
  return (
    <div style={{ padding: 20 }}>
      <NewPost />
      <PostList />
    </div>
  );
}

export default App;
