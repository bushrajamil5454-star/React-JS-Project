import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="page">
      <h1 className="page-title">Page not found</h1>
      <p className="page-sub">The page you are looking for does not exist. <Link to="/">Go to Dashboard</Link></p>
    </div>
  );
}

export default NotFound;
