import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StudentTable from '../components/StudentTable.jsx';
import Pagination from '../components/Pagination.jsx';
import Icon from '../components/Icons.jsx';
import { COURSES, PAGE_SIZE, STATUSES } from '../constants.js';

// All Students: search (from the top bar) + filter by course/status + pagination.
function AllStudents({ students, search, onSearch, onDelete }) {
  const [courseFilter, setCourseFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);

  // Go back to page 1 whenever the search or a filter changes.
  useEffect(() => {
    setPage(1);
  }, [search, courseFilter, statusFilter]);

  const query = search.trim().toLowerCase();
  const filtered = students.filter((s) => {
    const matchesSearch =
      query === '' ||
      s.name.toLowerCase().includes(query) ||
      s.email.toLowerCase().includes(query) ||
      s.course.toLowerCase().includes(query);
    const matchesCourse = courseFilter === 'All' || s.course === courseFilter;
    const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
    return matchesSearch && matchesCourse && matchesStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages); // in case the last item on a page was deleted
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const visible = filtered.slice(startIndex, startIndex + PAGE_SIZE);
  const filtersActive = query !== '' || courseFilter !== 'All' || statusFilter !== 'All';

  const clearFilters = () => {
    onSearch('');
    setCourseFilter('All');
    setStatusFilter('All');
  };

  return (
    <div className="page">
      <div className="card-head page-head">
        <div>
          <h1 className="page-title">All Students</h1>
          <p className="page-sub">{filtered.length} of {students.length} students shown</p>
        </div>
        <Link to="/add" className="btn btn-primary"><Icon name="plus" size={16} /> Add Student</Link>
      </div>

      <div className="card">
        <div className="filters">
          <div className="field">
            <label htmlFor="filter-course">Course</label>
            <select id="filter-course" value={courseFilter} onChange={(e) => setCourseFilter(e.target.value)}>
              <option value="All">All courses</option>
              {COURSES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="filter-status">Status</label>
            <select id="filter-status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="All">All statuses</option>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          {filtersActive && (
            <button type="button" className="btn btn-light" onClick={clearFilters}>Clear search and filters</button>
          )}
        </div>

        <StudentTable students={visible} startIndex={startIndex} onDelete={onDelete} />
        <Pagination page={currentPage} totalPages={totalPages} onChange={setPage} />
      </div>
    </div>
  );
}

export default AllStudents;
