import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';

export default function Navbar({ ids, active }) {
  const [open, setOpen] = useState(false);
  const label = (id) => id[0].toUpperCase() + id.slice(1);

  return (
    <header className="nav">
      <nav className="wrap">
        <Link className="logo" to="/">Nazib</Link>
        <button className="menu" aria-label="Toggle menu" aria-expanded={open}
          onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
        <ul className={open ? 'open' : ''}>
          {ids.map((id) => (
            <li key={id}>
              {id === 'home' ? (
                <Link to="/">Home</Link>
              ) : (
                <a href={'#' + id} className={active === id ? 'on' : ''}
                  onClick={() => setOpen(false)}>
                  {label(id)}
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}