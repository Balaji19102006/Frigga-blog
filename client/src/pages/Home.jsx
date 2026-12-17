import { useEffect, useState } from 'react';
import PostCard from '../components/PostCard';
import { fetchPosts, fetchCategories, getErrorMessage } from '../services/api';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState('');
  const [searchText, setSearchText] = useState('');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => {});
  }, []);

  // Reload posts whenever the category or the submitted search changes
  useEffect(() => {
    setLoading(true);
    setError('');
    fetchPosts({ status: 'published', category, search: query })
      .then(setPosts)
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [category, query]);

  const handleSearch = (e) => {
    e.preventDefault();
    setQuery(searchText.trim());
  };

  return (
    <section>
      <h1>DevOps and Cloud Articles</h1>

      <form className="filters" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search by title..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && posts.length === 0 && <p>No posts found.</p>}

      <div className="grid">
        {posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    </section>
  );
}