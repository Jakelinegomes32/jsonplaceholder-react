import React, { useState, useEffect } from 'react';

function PostsList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Erro ao buscar posts:', error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="section-container">
      <h2>Posts</h2>
      {loading ? (
        <p className="loading">Carregando posts...</p>
      ) : (
        <div className="posts-list">
          {posts.slice(0, 10).map(post => ( 
            <div key={post.id} className="post-item">
              <h4>{post.title}</h4>
              <p>
                <small>User ID: {post.userId} | Post ID: {post.id}</small>
              </p>
              <p>{post.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PostsList;