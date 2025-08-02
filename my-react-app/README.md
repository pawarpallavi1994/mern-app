# MERN Stack Blog Post App 📝

A full-stack blog post application built with the MERN stack (MongoDB, Express, React, Node.js). Users can create, view, and display blog posts with optional images.

---

## 🚀 Features

- Create blog posts with:
  - Title
  - Content
  - Optional image URL
- View all blog posts
- Store data in MongoDB
- React frontend with live form and post display

mern-blog/
│
├── backend/
│ ├── models/
│ │ └── Post.js
│ ├── routes/
│ │ └── posts.js
│ ├── db.js
│ ├── server.js
│ └── .env
│
└── frontend/
├── public/
└── src/
├── components/
│ ├── PostForm.js
│ └── PostList.js
├── App.js
└── index.js
