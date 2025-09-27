const { Post, Comment } = require("../models");

exports.addComment = async (req, res) => {
  try {
    const { postId } = req.params;
    const { text } = req.body;

    if (!text) return res.status(400).json({ error: "text is required" });

    const post = await Post.findByPk(postId);
    if (!post) return res.status(404).json({ error: "Post not found" });

    const comment = await Comment.create({ postId, text });
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
