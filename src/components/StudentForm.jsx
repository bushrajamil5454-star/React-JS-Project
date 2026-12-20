import { useState } from 'react';
import { COURSES, SEMESTERS, STATUSES } from '../constants.js';

// Form used by BOTH "Add Student" and "Edit Student".
// Props:
//   initialValues - starting values of the fields
//   students      - all students (used to stop duplicate emails)
//   editingId     - id of the student being edited (null when adding)
//   submitText    - text on the submit button
//   onSubmit      - function called with the clean data when the form is valid
//   onCancel      - function called when Cancel is clicked
function StudentForm({ initialValues, students, editingId = null, submitText, onSubmit, onCancel }) {
  const [form, setForm] = useState(initialValues);
  const [errors, setErrors] = useState({});

  // One handler for every input: updates the field whose name matches the input's name.
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' })); // clear the error while typing
  };

  const validate = () => {
    const found = {};
    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();

    if (name.length < 2) found.name = 'Name must be at least 2 characters.';
    else if (!/^[A-Za-z .'-]+$/.test(name)) found.name = 'Name can contain letters only.';

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) found.email = 'Enter a valid email address.';
    else if (students.some((s) => s.email.toLowerCase() === email && s.id !== editingId)) {
      found.email = 'This email is already registered.';
    }

    if (!form.course) found.course = 'Please select a course.';
    if (!form.semester) found.semester = 'Please select a semester.';
    if (!form.status) found.status = 'Please select a status.';
    return found;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stop the page from reloading
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length === 0) {
      onSubmit({
        name: form.name.trim(),
        email: form.email.trim(),
        course: form.course,
        semester: Number(form.semester),
        status: form.status,
      });
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Full Name</label>
          <input id="name" name="name" type="text" value={form.name} onChange={handleChange} placeholder="e.g. Ayesha Khan" />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="e.g. ayesha@test.com" />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <div className="field">
          <label htmlFor="course">Course</label>
          <select id="course" name="course" value={form.course} onChange={handleChange}>
            <option value="">Select course</option>
            {COURSES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.course && <span className="error">{errors.course}</span>}
        </div>

        <div className="field">
          <label htmlFor="semester">Semester</label>
          <select id="semester" name="semester" value={form.semester} onChange={handleChange}>
            <option value="">Select semester</option>
            {SEMESTERS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.semester && <span className="error">{errors.semester}</span>}
        </div>

        <div className="field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={form.status} onChange={handleChange}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.status && <span className="error">{errors.status}</span>}
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-light" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn-primary">{submitText}</button>
      </div>
    </form>
  );
}

export default StudentForm;
