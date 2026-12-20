import { Link, useNavigate, useParams } from 'react-router-dom';
import StudentForm from '../components/StudentForm.jsx';

function EditStudent({ students, onUpdate }) {
  const { id } = useParams();             // the :id from the URL (/edit/:id)
  const navigate = useNavigate();
  const student = students.find((s) => String(s.id) === id);

  if (!student) {
    return (
      <div className="page">
        <h1 className="page-title">Student not found</h1>
        <p className="page-sub">This student may have been deleted. <Link to="/students">Back to All Students</Link></p>
      </div>
    );
  }

  const handleSubmit = (data) => {
    onUpdate(student.id, data);
    navigate('/students');
  };

  return (
    <div className="page">
      <h1 className="page-title">Edit Student</h1>
      <p className="page-sub">Update the details of {student.name}.</p>
      {/* key makes React create a fresh form when a different student is opened */}
      <StudentForm
        key={student.id}
        initialValues={{ ...student, semester: String(student.semester) }}
        students={students}
        editingId={student.id}
        submitText="Save Changes"
        onSubmit={handleSubmit}
        onCancel={() => navigate('/students')}
      />
    </div>
  );
}

export default EditStudent;
