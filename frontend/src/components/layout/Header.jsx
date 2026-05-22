import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="topbar">
      <div className="app-layout topbar__inner">
        <NavLink to="/" className="brand" end>
          <span className="brand__icon" aria-hidden>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
          </span>
          <span className="brand__text">
            <span className="brand__title">Product Inventory</span>
            <span className="brand__subtitle">Manage stock & categories</span>
          </span>
        </NavLink>

        <nav className="nav-pills" aria-label="Main navigation">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav-pills__link ${isActive ? 'nav-pills__link--active' : ''}`
            }
            end
          >
            Products
          </NavLink>
          <NavLink
            to="/add"
            className={({ isActive }) =>
              `nav-pills__link nav-pills__link--cta ${isActive ? 'nav-pills__link--active' : ''}`
            }
          >
            + Add Product
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
