// Coloured pill showing Active / Inactive.
function StatusBadge({ status }) {
  return <span className={`badge ${status === 'Active' ? 'badge-active' : 'badge-inactive'}`}>{status}</span>;
}

export default StatusBadge;
