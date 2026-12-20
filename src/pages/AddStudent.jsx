import { useNavigate } from 'react-router-dom';
import StudentForm from '../components/StudentForm.jsx';

const emptyStudent = { name: '', email: '', course: '', semester: '', status: 'Active' };

function AddStudent({ students, onAdd }) {
  const navigate = useNavigate();

  const handleSubmit = (data) => {
    onAdd(data);          // App adds the student to the list
    navigate('/students'); // then show the All Students page
  };

  return (
    <div className="page">
      <h1 className="page-title">Add Student</h1>
      <p className="page-sub">Fill in the details below to register a new student.</p>
      <StudentForm
        initialValues={emptyStudent}
        students={students}
        submitText="Add Student"
        onSubmit={handleSubmit}
        onCancel={() => navigate('/students')}
      />
    </div>
  );
}

export default AddStudent;
