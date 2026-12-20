import { useLocation, useNavigate } from 'react-router-dom';
import Icon from './Icons.jsx';

// Top bar with the search box. Typing here searches students: if you are on another page,
// it opens the "All Students" page so the results are visible.
function Topbar({ search, onSearch, onMenu }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => {
    onSearch(e.target.value);
    if (location.pathname !== '/students') navigate('/students');
  };

  return (
    <header className="topbar">
      <button type="button" className="menu-btn" onClick={onMenu} aria-label="Open menu">
        <Icon name="menu" size={22} />
      </button>
      <div className="search-box">
        <Icon name="search" size={18} />
        <input
          type="search"
          placeholder="Search students..."
          value={search}
          onChange={handleChange}
          aria-label="Search students"
        />
      </div>
      <span className="avatar avatar-top" title="Admin">AD</span>
    </header>
  );
}

export default Topbar;
