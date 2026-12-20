import { useNavigate } from 'react-router-dom';
import Icon from './Icons.jsx';
import StatusBadge from './StatusBadge.jsx';

// Table of students with Edit and Delete buttons.
// Props: students (rows to show), startIndex (for the # column), onDelete (function from App).
function StudentTable({ students, startIndex = 0, onDelete }) {
  const navigate = useNavigate();

  if (students.length === 0) {
    return <p className="empty">No students found.</p>;
  }

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Semester</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={student.id}>
              <td>{startIndex + index + 1}</td>
              <td className="strong">{student.name}</td>
              <td>{student.email}</td>
              <td><span className="course-tag">{student.course}</span></td>
              <td>{student.semester}</td>
              <td><StatusBadge status={student.status} /></td>
              <td>
                <div className="actions">
                  <button type="button" className="icon-btn edit" title="Edit"
                    aria-label={`Edit ${student.name}`} onClick={() => navigate(`/edit/${student.id}`)}>
                    <Icon name="edit" size={14} />
                  </button>
                  <button type="button" className="icon-btn delete" title="Delete"
                    aria-label={`Delete ${student.name}`} onClick={() => onDelete(student)}>
                    <Icon name="trash" size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
