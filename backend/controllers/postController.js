const { Post, Comment } = require("../models");

exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.findAll({
      include: { model: Comment, as: "comments" },
      order: [["createdAt", "DESC"]],
    });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

exports.createPost = async (req, res) => {
  try {
    const { imageUrl, description } = req.body;
    if (!imageUrl)
      return res.status(400).json({ error: "imageUrl is required" });

    const post = await Post.create({ imageUrl, description });
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
