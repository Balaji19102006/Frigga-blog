const mongoose = require('mongoose');

const CATEGORIES = ['Cloud', 'CI/CD', 'Kubernetes', 'Monitoring', 'Security'];

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    summary: {
      type: String,
      trim: true,
      maxlength: [300, 'Summary cannot exceed 300 characters'],
      default: '',
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: { values: CATEGORIES, message: 'Invalid category' },
    },
    author: {
      type: String,
      trim: true,
      default: 'Frigga Labs Team',
    },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'published',
    },
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

const Post = mongoose.model('Post', postSchema);
Post.CATEGORIES = CATEGORIES;

module.exports = Post;