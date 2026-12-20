import { NavLink } from 'react-router-dom';
import Icon from './Icons.jsx';
import { THEME_PALETTES } from '../constants.js';

// Left-side navigation bar. `open` is used on small screens (the sidebar slides in).
function Sidebar({ open, onClose, darkMode, onToggleTheme, palette, customAccent, onSelectPalette, onCustomAccentChange }) {
  const links = [
    { to: '/', label: 'Dashboard', icon: 'home', end: true },
    { to: '/add', label: 'Add Student', icon: 'plus' },
    { to: '/students', label: 'All Students', icon: 'users' },
    { to: '/about', label: 'About', icon: 'info' },
    { to: '/contact', label: 'Contact', icon: 'mail' },
  ];

  return (
    <>
      {open && <div className="overlay" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <span className="brand-logo"><Icon name="cap" size={20} /></span>
          <span className="brand-name">StudentHub</span>
        </div>

        <nav aria-label="Main navigation" className="nav">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={onClose}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon name={link.icon} />
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="theme-settings">
            <span className="theme-label">Color theme</span>
            <div className="palette-options" role="group" aria-label="Choose a color theme">
              {THEME_PALETTES.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={`palette-swatch ${palette === option.id ? 'selected' : ''}`}
                  style={{ '--swatch-color': option.swatch }}
                  onClick={() => onSelectPalette(option.id)}
                  aria-label={`${option.label} theme`}
                  aria-pressed={palette === option.id}
                  title={option.label}
                />
              ))}
              <label className={`palette-swatch custom-swatch ${palette === 'custom' ? 'selected' : ''}`} title="Custom accent color">
                <input
                  type="color"
                  value={customAccent}
                  onChange={(event) => onCustomAccentChange(event.target.value)}
                  aria-label="Choose a custom accent color"
                />
              </label>
            </div>
          </div>
          <button type="button" className="theme-toggle" onClick={onToggleTheme}
            aria-label="Toggle dark mode" aria-pressed={darkMode}>
            <Icon name={darkMode ? 'moon' : 'sun'} size={16} />
            <span className={`switch ${darkMode ? 'on' : ''}`}><span className="knob" /></span>
          </button>
          <div className="admin">
            <span className="avatar">AD</span>
            <div>
              <div className="admin-name">Admin</div>
              <div className="admin-status"><span className="dot" /> Online</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
