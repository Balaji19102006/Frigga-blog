import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">Frigga Labs Blog</Link>
      <nav>
        <NavLink to="/" end>Blog</NavLink>
        <NavLink to="/admin">Admin</NavLink>
      </nav>
    </header>
  );
}