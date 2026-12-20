import Icon from './Icons.jsx';

// One summary box on the dashboard (e.g. "4 Total Students").
function StatCard({ icon, value, label, tone }) {
  return (
    <div className={`stat-card ${tone}`}>
      <span className="stat-icon"><Icon name={icon} size={22} /></span>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default StatCard;
