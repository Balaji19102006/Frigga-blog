import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchPost, getErrorMessage } from '../services/api';

export default function PostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPost(id)
      .then(setPost)
      .catch((err) => setError(getErrorMessage(err)));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!post) return <p>Loading...</p>;

  return (
    <article className="post">
      <Link to="/">← Back to blog</Link>
      <span className="tag">{post.category}</span>
      <h1>{post.title}</h1>
      <small>
        {post.author} · {new Date(post.createdAt).toLocaleDateString()}
      </small>
      <p className="content">{post.content}</p>
    </article>
  );
}