# Viva notes - StudentHub

Learn these. The examiner will ask you to explain YOUR code and may ask you to change something live.

## 1. The big picture (say this first)
"StudentHub is a React single-page app. `App.jsx` holds the main state: the list of students. Pages receive the data and
functions as **props**. React Router shows a different page for each URL without reloading. The student list is saved in
**localStorage** with `useEffect`, so it stays after refresh. There is no backend."

## 2. Where each React concept is used
| Concept | Where | One-line explanation |
|---|---|---|
| Component | every file in `components/` and `pages/` | A function that returns JSX (HTML-like code). Reusable. |
| Props | `<StudentTable students={...} onDelete={...} />` | Data/functions passed from a parent to a child. Read-only in the child. |
| useState | `App.jsx`: `students`, `search`, `darkMode`, `toast`, `deleteTarget` | Stores data that changes. Changing it re-renders the screen. |
| useEffect | `App.jsx` (3 times) | 1) save students to localStorage when they change, 2) apply the theme, 3) hide the toast after 2.5 s. Also `AllStudents.jsx` resets to page 1 when search/filters change. |
| React Router | `main.jsx`, `App.jsx`, `Sidebar.jsx` | `BrowserRouter` enables routing, `Routes/Route` map URLs to pages, `NavLink` makes sidebar links (adds the `active` class), `useNavigate` changes page from code, `useParams` reads `:id` in `/edit/:id`. |
| Controlled inputs | `StudentForm.jsx` | Input value comes from state, `onChange` updates state. |
| Lifting state up | `students` lives in `App`, not in each page | So Dashboard, list and forms all see the same data. |
| Conditional rendering | `{deleteTarget && <ConfirmDialog />}`, empty table message | Show something only when a condition is true. |
| Lists and keys | `students.map(... key={student.id})` | `key` helps React track each row. |

## 3. How the main features work
- **Add:** form validates (name, email format, unique email, course, semester) then `addStudent` in `App.jsx`: `setStudents(prev => [...prev, {...data, id: Date.now()}])`.
- **Edit:** `/edit/:id` finds the student with `useParams`, fills the same form, `updateStudent` uses `map` to replace that record.
- **Delete:** the button sets `deleteTarget`; the dialog's Delete runs `students.filter(s => s.id !== deleteTarget.id)`.
- **Dashboard counts:** not stored. Calculated on every render: `students.filter(s => s.status === 'Active').length`. That is why they update automatically.
- **Search:** the top bar input updates `search` in `App`. `AllStudents` filters by name, email or course (`toLowerCase().includes(query)`).
- **Filters:** course and status dropdowns are local state in `AllStudents`; the list is filtered by all of search + course + status together.
- **Pagination:** `PAGE_SIZE = 5`; `totalPages = Math.ceil(filtered.length / 5)`; `slice(start, start + 5)`.
- **localStorage:** `useState(loadStudents)` reads it at start; `useEffect` writes it after each change. Data is stored as a JSON string (`JSON.stringify` / `JSON.parse`).
- **Dark mode:** a `data-theme` attribute on `<html>`; CSS variables change colours.
- **Responsive:** CSS `@media (max-width: 900px)` turns the sidebar into a slide-in menu; tables scroll sideways.

## 4. Questions you may be asked
1. **What is React?** A JavaScript library for building user interfaces from components.
2. **What is JSX?** HTML-like syntax inside JavaScript; it is converted to JavaScript calls by the build tool (Vite).
3. **Props vs state?** Props come from the parent and are read-only; state is owned by the component and can change.
4. **Why `e.preventDefault()` in the form?** To stop the browser reloading the page on submit.
5. **Why `[...prev, newStudent]` and not `push`?** State must not be changed directly; we make a new array so React notices the change.
6. **What does the dependency array in `useEffect` do?** `[students]` means "run only when `students` changes". `[]` means once at start.
7. **How do sidebar links open pages without reloading?** `NavLink` changes the URL with the History API; React Router then renders the matching `Route`.
8. **What is `:id` in the route?** A URL parameter; `useParams()` gives its value as a string, so I compare with `String(s.id)`.
9. **Why is `key` needed in lists?** So React can identify which item changed, was added or removed.
10. **What is Vite?** The tool that runs the dev server and builds the project. `npm run dev` starts it.
11. **What are `package.json` and `node_modules`?** `package.json` lists the dependencies; `npm install` downloads them into `node_modules` (not uploaded to GitHub).
12. **How do you stop duplicate emails?** In `validate()` I check `students.some(...)`, ignoring the student being edited (`editingId`).
13. **Limitations / improvements?** Data is only in one browser; a backend with a database would share data. Could add login and sorting.

## 5. Small changes they may ask for (know where to edit)
- Add a course: `COURSES` in `src/constants.js`. Change rows per page: `PAGE_SIZE` there too.
- Change main colour: `--primary` in `src/index.css`.
- Add a field (e.g. phone): add it in `StudentForm.jsx` (state, input, validation), show it in `StudentTable.jsx`.
- Change sample data: `initialStudents` in `src/utils/storage.js` (clear localStorage to see it).
