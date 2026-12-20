import { Link } from 'react-router-dom';
import HeroArt from '../components/HeroArt.jsx';
import StatCard from '../components/StatCard.jsx';
import StudentTable from '../components/StudentTable.jsx';
import Icon from '../components/Icons.jsx';

// Dashboard overview derived from the current student records.
function Dashboard({ students, onDelete }) {
  const total = students.length;
  const active = students.filter((s) => s.status === 'Active').length;
  const inactive = students.filter((s) => s.status === 'Inactive').length;
  const activePercent = total ? Math.round((active / total) * 100) : 0;
  const courseCounts = students.reduce((counts, student) => {
    const course = student.course || 'Unassigned';
    counts.set(course, (counts.get(course) || 0) + 1);
    return counts;
  }, new Map());
  const programs = [...courseCounts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 4);
  const recent = [...students].reverse().slice(0, 5);

  return (
    <div className="page dashboard-page">
      <header className="dashboard-heading">
        <div>
          <span className="eyebrow">STUDENTHUB / OVERVIEW</span>
          <h1 className="page-title">Welcome back, Admin</h1>
          <p className="page-sub">Your student community, at a glance.</p>
        </div>
      </header>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <section className="hero">
            <div className="hero-text">
              <span className="hero-kicker">YOUR CAMPUS, ORGANIZED</span>
              <h2>Student records, <span>made clear.</span></h2>
              <p>Keep names, programs, and enrollment status together in one place.</p>
              <Link to="/add" className="btn btn-primary"><Icon name="plus" size={16} /> Add student</Link>
            </div>
            <HeroArt />
          </section>

          <section className="stats" aria-label="Student statistics">
            <StatCard icon="users" value={total} label="Total students" tone="primary" />
            <StatCard icon="check" value={active} label="Active" tone="green" />
            <StatCard icon="ban" value={inactive} label="Inactive" tone="red" />
            <StatCard icon="cap" value={courseCounts.size} label="Programs" tone="gold" />
          </section>

          <section className="card">
            <div className="card-head">
              <h2>Recently added</h2>
              <Link to="/students" className="btn btn-light btn-sm">All students <Icon name="arrow" size={14} /></Link>
            </div>
            <StudentTable students={recent} onDelete={onDelete} />
          </section>
        </div>

        <aside className="dashboard-rail" aria-label="Student overview details">
          <section className="card status-panel">
            <div className="card-head">
              <h2>Enrollment</h2>
              <span className="muted">{total} total</span>
            </div>
            <div className="status-meter" style={{ '--meter-value': `${activePercent}%` }} role="img" aria-label={`${activePercent}% of students are active`}>
              <span>{activePercent}%</span>
            </div>
            <p className="status-caption">Active students</p>
            <div className="status-breakdown">
              <div className="status-row"><span><i className="status-dot active-dot" />Active</span><strong>{active}</strong></div>
              <div className="status-row"><span><i className="status-dot inactive-dot" />Inactive</span><strong>{inactive}</strong></div>
            </div>
          </section>

          <section className="card program-panel">
            <div className="card-head">
              <h2>Programs</h2>
              <span className="muted">{courseCounts.size}</span>
            </div>
            {programs.length ? (
              <ul className="program-list">
                {programs.map(([course, count]) => (
                  <li key={course}><span>{course}</span><strong>{count}</strong></li>
                ))}
              </ul>
            ) : (
              <p className="empty program-empty">No programs added yet.</p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}

export default Dashboard;
