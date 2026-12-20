import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import Dashboard from './pages/Dashboard.jsx';
import AddStudent from './pages/AddStudent.jsx';
import EditStudent from './pages/EditStudent.jsx';
import AllStudents from './pages/AllStudents.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import { THEME_PALETTES } from './constants.js';
import { CUSTOM_ACCENT_KEY, PALETTE_KEY, THEME_KEY, loadStudents, saveStudents } from './utils/storage.js';

const DEFAULT_ACCENT = THEME_PALETTES[0].swatch;
const isValidHexColor = (value) => /^#[0-9a-f]{6}$/i.test(value || '');

function App() {
  // ---------- STATE ----------
  const [students, setStudents] = useState(loadStudents);        // all student records
  const [search, setSearch] = useState('');                      // text typed in the top search bar
  const [sidebarOpen, setSidebarOpen] = useState(false);         // mobile menu open/closed
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem(THEME_KEY) === 'dark');
  const [palette, setPalette] = useState(() => {
    const savedPalette = localStorage.getItem(PALETTE_KEY);
    return savedPalette === 'custom' || THEME_PALETTES.some(({ id }) => id === savedPalette)
      ? savedPalette
      : 'evergreen';
  });
  const [customAccent, setCustomAccent] = useState(() => {
    const savedAccent = localStorage.getItem(CUSTOM_ACCENT_KEY);
    return isValidHexColor(savedAccent) ? savedAccent : DEFAULT_ACCENT;
  });
  const [deleteTarget, setDeleteTarget] = useState(null);        // student waiting for delete confirmation
  const [toast, setToast] = useState('');                        // small message after an action

  // ---------- EFFECTS ----------
  // Save students to localStorage every time the list changes.
  useEffect(() => {
    saveStudents(students);
  }, [students]);

  // Apply and remember the theme.
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    root.setAttribute('data-palette', palette);
    root.style.setProperty('--custom-primary', customAccent);
    localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    localStorage.setItem(PALETTE_KEY, palette);
    localStorage.setItem(CUSTOM_ACCENT_KEY, customAccent);
  }, [darkMode, palette, customAccent]);

  // Hide the toast message after 2.5 seconds.
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  // ---------- CRUD FUNCTIONS ----------
  const addStudent = (data) => {
    setStudents((prev) => [...prev, { ...data, id: Date.now() }]);
    setToast('Student added successfully.');
  };

  const updateStudent = (id, data) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...data } : s)));
    setToast('Student updated successfully.');
  };

  const confirmDelete = () => {
    setStudents((prev) => prev.filter((s) => s.id !== deleteTarget.id));
    setToast(`${deleteTarget.name} was deleted.`);
    setDeleteTarget(null);
  };

  return (
    <div className="app">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((d) => !d)}
        palette={palette}
        customAccent={customAccent}
        onSelectPalette={setPalette}
        onCustomAccentChange={(color) => {
          setCustomAccent(color);
          setPalette('custom');
        }}
      />

      <div className="main">
        <Topbar search={search} onSearch={setSearch} onMenu={() => setSidebarOpen(true)} />

        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard students={students} onDelete={setDeleteTarget} />} />
            <Route path="/add" element={<AddStudent students={students} onAdd={addStudent} />} />
            <Route path="/students" element={<AllStudents students={students} search={search} onSearch={setSearch} onDelete={setDeleteTarget} />} />
            <Route path="/edit/:id" element={<EditStudent students={students} onUpdate={updateStudent} />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <footer className="footer">
          <span>© {new Date().getFullYear()} StudentHub. All rights reserved.</span>
          <span className="footer-links">Privacy · Terms · Contact</span>
        </footer>
      </div>

      {deleteTarget && (
        <ConfirmDialog
          title="Delete student?"
          message={`Are you sure you want to delete ${deleteTarget.name}? This cannot be undone.`}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}

export default App;
