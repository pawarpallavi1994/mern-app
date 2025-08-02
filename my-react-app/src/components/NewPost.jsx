import React, { useState } from "react";
import axios from "axios";

function NewPost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {   //directly connect to the backend route
      await axios.post("http://localhost:5000/api/posts", {
        title,
        content,
        imageUrl,
      });
      setTitle("");
      setContent("");
      setImageUrl("");
      alert("Post created!");
    } catch (err) {
      console.error(err);
      alert("Error creating post.");
    }
  };

  return (
   <form onSubmit={handleSubmit} className="post-form card p-4 mb-4 shadow">
  <h2 className="mb-3">Create New Post</h2>
  <input
    className="form-control"
    placeholder="Title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    required
  />
  <textarea
    className="form-control"
    placeholder="Content"
    value={content}
    onChange={(e) => setContent(e.target.value)}
    required
    rows="4"
  />
  <input
    className="form-control"
    placeholder="Image URL (optional)"
    value={imageUrl}
    onChange={(e) => setImageUrl(e.target.value)}
  />
  <button className="btn btn-primary mt-3" type="submit">
    Submit
  </button>
</form>
  );
}

export default NewPost;
