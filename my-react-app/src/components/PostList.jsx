import React, { useEffect, useState } from "react";
import axios from "axios";

function PostList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios   //directly connect to the backend route
      .get("http://localhost:5000/api/posts")
      .then((res) => setPosts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2>All Blog Posts</h2>

      {Array.isArray(posts) && posts.length > 0 ? (
        posts.map((post) => (
          <div className="blog-post" key={post._id}>
    {post.imageUrl && <img src={post.imageUrl} alt="Post" />}
    <h3 className="mt-3">{post.title}</h3>
    <p>{post.content}</p>
  </div>
        ))
      ) : (
        <p>No posts available.</p>
      )}
    </div>
  );
}

export default PostList;
