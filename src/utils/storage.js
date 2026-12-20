// Helpers to save and load data from the browser's localStorage.
export const STUDENTS_KEY = 'studenthub_students';
export const THEME_KEY = 'studenthub_theme';
export const PALETTE_KEY = 'studenthub_palette';
export const CUSTOM_ACCENT_KEY = 'studenthub_custom_accent';
export const MESSAGES_KEY = 'studenthub_messages';

// Sample students shown the first time the app opens (matches the reference design: 4 total, 3 active, 1 inactive).
export const initialStudents = [
  { id: 1, name: 'Ayesha Khan', email: 'ayesha@test.com', course: 'BS CS', semester: 5, status: 'Active' },
  { id: 2, name: 'Ali Raza', email: 'ali@test.com', course: 'BS SE', semester: 3, status: 'Active' },
  { id: 3, name: 'Sara Ahmed', email: 'sara@test.com', course: 'BS AI', semester: 2, status: 'Inactive' },
  { id: 4, name: 'Usman Tariq', email: 'usman@test.com', course: 'BS CS', semester: 7, status: 'Active' },
];

export function loadStudents() {
  try {
    const saved = localStorage.getItem(STUDENTS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (error) {
    console.error('Could not read students from localStorage', error);
  }
  return initialStudents;
}

export function saveStudents(students) {
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
}
