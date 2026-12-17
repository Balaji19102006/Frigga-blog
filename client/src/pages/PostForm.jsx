import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  fetchPost,
  fetchCategories,
  createPost,
  updatePost,
  getErrorMessage,
} from '../services/api';

const emptyForm = {
  title: '',
  summary: '',
  content: '',
  category: '',
  author: 'Frigga Labs Team',
  status: 'published',
};

export default function PostForm() {
  const { id } = useParams(); // present only when editing
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    if (!id) return;
    fetchPost(id)
      .then((p) =>
        setForm({
          title: p.title,
          summary: p.summary || '',
          content: p.content,
          category: p.category,
          author: p.author,
          status: p.status,
        })
      )
      .catch((err) => setError(getErrorMessage(err)));
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      if (id) await updatePost(id, form);
      else await createPost(form);
      navigate('/admin');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <section>
      <h1>{id ? 'Edit Post' : 'New Post'}</h1>
      {error && <p className="error">{error}</p>}

      <form className="form" onSubmit={handleSubmit}>
        <label>Title
          <input name="title" value={form.title} onChange={handleChange} />
        </label>

        <label>Summary
          <input name="summary" value={form.summary} onChange={handleChange} />
        </label>

        <label>Category
          <select name="category" value={form.category} onChange={handleChange}>
            <option value="">Select a category</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        <label>Author
          <input name="author" value={form.author} onChange={handleChange} />
        </label>

        <label>Status
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </label>

        <label>Content
          <textarea name="content" rows="8" value={form.content} onChange={handleChange} />
        </label>

        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save Post'}
        </button>
      </form>
    </section>
  );
}