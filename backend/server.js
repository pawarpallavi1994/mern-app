const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./db");

const app = express();
app.use(cors()); //all frontend request form different origin
app.use(express.json());

// Connect to MongoDB
connectDB();

// Import routes
const postsRoute = require("./routes/post");
app.use("/api/posts", postsRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
