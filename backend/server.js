require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { sequelize } = require("./models");

const postRoutes = require("./routes/postRoutes");
const commentRoutes = require("./routes/commentRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/posts", postRoutes);
app.use("/api/posts", commentRoutes);

app.get("/", (req, res) => res.json({ message: "API running" }));

// Start
const PORT = 4000;
app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
