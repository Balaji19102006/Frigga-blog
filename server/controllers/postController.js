const mongoose = require('mongoose');
const Post = require('../models/Post');

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// Only these fields may be set from the request body
const pickFields = (body) => {
  const { title, summary, content, category, author, status } = body;
  return { title, summary, content, category, author, status };
};

// GET /api/posts?category=Cloud&search=docker&status=published
exports.getPosts = async (req, res, next) => {
  try {
    const { category, search, status } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (status) filter.status = status;
    if (search) {
      // escape special characters so the search text is treated as plain text
      const safe = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.title = { $regex: safe, $options: 'i' };
    }

    const posts = await Post.find(filter).sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    next(error);
  }
};

// GET /api/posts/:id
exports.getPost = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      res.status(400);
      throw new Error('Invalid post ID');
    }
    const post = await Post.findById(req.params.id);
    if (!post) {
      res.status(404);
      throw new Error('Post not found');
    }
    res.json(post);
  } catch (error) {
    next(error);
  }
};

// POST /api/posts
exports.createPost = async (req, res, next) => {
  try {
    const post = await Post.create(pickFields(req.body));
    res.status(201).json(post);
  } catch (error) {
    next(error);
  }
};

// PUT /api/posts/:id
exports.updatePost = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      res.status(400);
      throw new Error('Invalid post ID');
    }
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      pickFields(req.body),
      { new: true, runValidators: true }
    );
    if (!post) {
      res.status(404);
      throw new Error('Post not found');
    }
    res.json(post);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/posts/:id
exports.deletePost = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      res.status(400);
      throw new Error('Invalid post ID');
    }
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) {
      res.status(404);
      throw new Error('Post not found');
    }
    res.json({ message: 'Post deleted' });
  } catch (error) {
    next(error);
  }
};