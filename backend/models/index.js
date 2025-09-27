const Post = require("./post");
const Comment = require("./comment");

// Associations
Post.hasMany(Comment, {
  as: "comments",
  foreignKey: "postId",
  onDelete: "CASCADE",
});
Comment.belongsTo(Post, { foreignKey: "postId" });

module.exports = { Post, Comment };
