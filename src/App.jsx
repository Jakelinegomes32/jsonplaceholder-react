// src/App.jsx
import React from 'react';
import UsersList from './components/UsersList'; 
import PostsList from './components/PostsList'; 
import './App.css'; 

function App() {
  return (
    <>
      <h1>JSONPlaceholder - Users & Posts</h1>
      
      <UsersList />
      
      <PostsList />
    </>
  );
}

export default App;