import Icon from '../components/Icons.jsx';

function About() {
  const features = [
    'Dashboard with total, active and inactive student counts',
    'Add, edit and delete student records',
    'Search students and filter by course or status',
    'Data is saved in your browser (localStorage)',
    'Light and dark mode',
    'Works on phones, tablets and computers',
  ];

  return (
    <div className="page">
      <h1 className="page-title">About StudentHub</h1>
      <p className="page-sub">A simple student management system built with React.</p>

      <div className="card prose">
        <h2>What is StudentHub?</h2>
        <p>
          StudentHub helps a department or institute keep its student records in one place. Staff can register
          new students, update their details, mark them as active or inactive, and quickly find anyone using
          search and filters.
        </p>
        <h2>Main features</h2>
        <ul className="feature-list">
          {features.map((f) => (
            <li key={f}><Icon name="check" size={16} /> {f}</li>
          ))}
        </ul>
        <h2>Built with</h2>
        <p>
          React (components, props, useState, useEffect), React Router for page navigation, plain CSS for the
          responsive layout, and the browser's localStorage so the data stays after you refresh the page.
          No backend is used.
        </p>
      </div>
    </div>
  );
}

export default About;
