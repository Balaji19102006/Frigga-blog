import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  return (
    <article className="card">
      <span className="tag">{post.category}</span>
      <h3>
        <Link to={`/posts/${post._id}`}>{post.title}</Link>
      </h3>
      <p>{post.summary || post.content.slice(0, 120) + '...'}</p>
      <small>
        {post.author} · {new Date(post.createdAt).toLocaleDateString()}
      </small>
    </article>
  );
}